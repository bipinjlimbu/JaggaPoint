"use client";

import {
    useRef,
    useState,
    useEffect,
    type ClipboardEvent,
    type ChangeEvent,
    type KeyboardEvent,
    type FormEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Mail,
    ShieldCheck,
    RefreshCw,
    ArrowRight,
} from "lucide-react";

import VerifyEmailSkeleton from "@/components/skeleton/auth/VerifyEmailSkeleton";
import EmailVerificationSuccess from "@/components/auth/EmailVerificationSuccess";
import EmailVerificationFailed from "@/components/auth/EmailVerificationFailed";
import { useToast } from "@/components/toast/ToastProvider";
import {
    getProfile,
    resendOTP,
    requestEmailVerification,
    verifyEmail,
} from "@/services/profileService";
import type { VerificationStatus } from "@/types/toast";
import { getAuthStatus } from "@/lib/authStatus";
import NavLogo from "@/images/NavLogo.png";

export default function VerifyEmailPage() {
    const router = useRouter();
    const { showToast } = useToast();

    const [digits, setDigits] = useState(["", "", "", "", "", ""]);
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [isCheckingProfile, setIsCheckingProfile] = useState(true);
    const [isAuthChecked, setIsAuthChecked] = useState(false);
    const [isAlreadyVerified, setIsAlreadyVerified] = useState(false);
    const [profileCheckFailed, setProfileCheckFailed] = useState(false);
    const [status, setStatus] = useState<VerificationStatus>("pending");
    const [fieldError, setFieldError] = useState("");
    const [failedMessage, setFailedMessage] = useState("");

    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
    const redirectingRef = useRef(false);

    useEffect(() => {
        const checkAuthStatus = () => {
            if (!getAuthStatus()) {
                if (!redirectingRef.current) {
                    redirectingRef.current = true;

                    showToast(
                        "You must be logged in to verify your email.",
                        "error"
                    );

                    router.replace("/login");
                }

                return;
            }

            redirectingRef.current = false;
            setIsAuthChecked(true);
        };

        checkAuthStatus();

        window.addEventListener("auth-change", checkAuthStatus);

        return () => {
            window.removeEventListener("auth-change", checkAuthStatus);
        };
    }, [router, showToast]);

    useEffect(() => {
        if (!isAuthChecked) return;

        let isMounted = true;
        let redirectTimeout: ReturnType<typeof setTimeout> | undefined;

        async function checkVerificationStatus() {
            try {
                const response = await getProfile();

                if (!isMounted) return;

                if (response.user.is_verified) {
                    setIsAlreadyVerified(true);

                    showToast(
                        "Your email is already verified. Redirecting to your profile.",
                        "info"
                    );

                    redirectTimeout = setTimeout(() => {
                        router.replace("/profile");
                    }, 3500);

                    return;
                }

                inputRefs.current[0]?.focus();
            } catch {
                if (!isMounted) return;

                setProfileCheckFailed(true);

                showToast(
                    "Unable to check your verification status. Please try again.",
                    "error"
                );
            } finally {
                if (isMounted) {
                    setIsCheckingProfile(false);
                }
            }
        }

        void checkVerificationStatus();

        return () => {
            isMounted = false;

            if (redirectTimeout) {
                clearTimeout(redirectTimeout);
            }
        };
    }, [isAuthChecked, router, showToast]);

    useEffect(() => {
        if (status !== "success") return;

        const timeoutId = setTimeout(() => {
            router.push("/profile");
            router.refresh();
        }, 3500);

        return () => clearTimeout(timeoutId);
    }, [status, router]);

    function handleChange(
        index: number,
        event: ChangeEvent<HTMLInputElement>
    ) {
        const value = event.target.value.replace(/\D/g, "");
        const nextDigits = [...digits];

        if (value.length > 1) {
            const pastedDigits = value.slice(0, 6).split("");
            const nextValues = ["", "", "", "", "", ""];

            pastedDigits.forEach((digit, pastedIndex) => {
                nextValues[pastedIndex] = digit;
            });

            setDigits(nextValues);
            setFieldError("");

            inputRefs.current[Math.min(pastedDigits.length, 5)]?.focus();
            return;
        }

        nextDigits[index] = value;

        setDigits(nextDigits);
        setFieldError("");

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    }

    function handleKeyDown(
        index: number,
        event: KeyboardEvent<HTMLInputElement>
    ) {
        if (event.key === "Backspace" && !digits[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        if (event.key === "ArrowLeft" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        if (event.key === "ArrowRight" && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    }

    function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
        event.preventDefault();

        const pastedDigits = event.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 6)
            .split("");

        if (pastedDigits.length === 0) return;

        const nextDigits = ["", "", "", "", "", ""];

        pastedDigits.forEach((digit, index) => {
            nextDigits[index] = digit;
        });

        setDigits(nextDigits);
        setFieldError("");

        inputRefs.current[Math.min(pastedDigits.length, 5)]?.focus();
    }

    function getErrorDetails(error: unknown): {
        message: string;
        otpError: boolean;
    } {
        if (typeof error === "string") {
            return { message: error, otpError: false };
        }

        if (typeof error === "object" && error !== null) {
            const response = error as Record<string, unknown>;

            if (typeof response.otp === "string") {
                return {
                    message: response.otp,
                    otpError: true,
                };
            }

            if (Array.isArray(response.otp)) {
                return {
                    message: response.otp.join(" "),
                    otpError: true,
                };
            }

            if (typeof response.message === "string") {
                return {
                    message: response.message,
                    otpError: false,
                };
            }

            if (typeof response.detail === "string") {
                return {
                    message: response.detail,
                    otpError: false,
                };
            }

            if (typeof response.error === "string") {
                return {
                    message: response.error,
                    otpError: false,
                };
            }
        }

        return {
            message: "Something went wrong. Please try again.",
            otpError: false,
        };
    }

    async function handleVerify(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (isLoading || isResending) return;

        const otp = digits.join("");

        setFieldError("");

        if (otp.length !== 6) {
            setFieldError("Please enter the complete six-digit OTP.");

            const firstEmptyIndex = digits.findIndex((digit) => !digit);

            if (firstEmptyIndex !== -1) {
                inputRefs.current[firstEmptyIndex]?.focus();
            }

            return;
        }

        setIsLoading(true);

        try {
            const response = await verifyEmail(otp);
            const message =
                response.message ||
                "Your email has been verified successfully.";

            setStatus("success");
            showToast(message, "success");
        } catch (error) {
            const details = getErrorDetails(error);

            if (details.otpError) {
                const message = details.message || "The OTP is invalid.";

                setFailedMessage(message);
                setStatus("failed");
                showToast(message, "error");
            } else {
                showToast(details.message, "error");
            }
        } finally {
            setIsLoading(false);
        }
    }

    async function handleResend() {
        if (isResending || isLoading) return;

        setFieldError("");
        setIsResending(true);

        try {
            const response = await resendOTP();
            const message =
                response.message || "A new verification code has been sent.";

            setDigits(["", "", "", "", "", ""]);
            setStatus("pending");
            setFailedMessage("");

            showToast(message, "success");

            requestAnimationFrame(() => {
                inputRefs.current[0]?.focus();
            });
        } catch (error) {
            const details = getErrorDetails(error);

            if (details.message === "Email is already verified.") {
                setIsAlreadyVerified(true);

                showToast(
                    "Your email is already verified. Redirecting to your profile.",
                    "info"
                );

                window.setTimeout(() => {
                    router.replace("/profile");
                }, 3500);
            } else {
                setFailedMessage(details.message);
                showToast(details.message, "error");
            }
        } finally {
            setIsResending(false);
        }
    }

    async function handleInitialSend() {
        if (isResending || isLoading) return;

        setFieldError("");
        setIsResending(true);

        try {
            const response = await requestEmailVerification();
            const message =
                response.message || "A new verification code has been sent.";

            setDigits(["", "", "", "", "", ""]);

            showToast(message, "success");

            requestAnimationFrame(() => {
                inputRefs.current[0]?.focus();
            });
        } catch (error) {
            const details = getErrorDetails(error);

            if (details.message === "Email is already verified.") {
                setIsAlreadyVerified(true);

                showToast(
                    "Your email is already verified. Redirecting to your profile.",
                    "info"
                );

                window.setTimeout(() => {
                    router.replace("/profile");
                }, 3500);
            } else {
                showToast(details.message, "error");
            }
        } finally {
            setIsResending(false);
        }
    }

    if (
        !isAuthChecked ||
        isCheckingProfile ||
        isAlreadyVerified ||
        isLoading ||
        redirectingRef.current
    ) {
        return <VerifyEmailSkeleton />;
    }

    if (profileCheckFailed) {
        return (
            <main className="flex min-h-[75vh] items-center justify-center bg-[#F5F3EC] px-5 py-16 sm:px-8">
                <section className="w-full max-w-2xl border border-[#E3E3D9] bg-white px-7 py-12 sm:px-12 sm:py-14">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                        Account verification
                    </p>

                    <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[#193629] sm:text-4xl">
                        Unable to check your account
                    </h1>

                    <p className="mt-5 max-w-lg text-sm leading-7 text-[#78847C]">
                        We couldn&apos;t retrieve your account verification
                        status. Please try again.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-[#E3E3D9] pt-7">
                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                            className="inline-flex items-center gap-2 bg-[#244638] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193629]"
                        >
                            Try again
                            <ArrowRight size={16} />
                        </button>

                        <Link
                            href="/profile"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#355D49] transition hover:text-[#193629]"
                        >
                            <ArrowLeft size={15} />
                            Back to profile
                        </Link>
                    </div>
                </section>
            </main>
        );
    }

    if (status === "success") {
        return <EmailVerificationSuccess />;
    }

    if (status === "failed") {
        return (
            <EmailVerificationFailed
                message={failedMessage}
                isResending={isResending}
                onResend={handleResend}
            />
        );
    }

    const isOtpComplete = digits.every((digit) => digit !== "");

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#F5F3EC] px-4 py-10 text-[#244638] sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full border border-[#E3E3D9] opacity-70" />
            <div className="pointer-events-none absolute -right-20 top-32 h-[300px] w-[300px] rounded-full border border-[#E3E3D9] opacity-70" />

            <div className="relative mx-auto max-w-7xl">
                <header className="mb-12 flex items-center justify-between border-b border-[#DCDDD1] pb-6 sm:mb-16">
                    <Link href="/" aria-label="JaggaPoint home">
                        <Image
                            src={NavLogo}
                            alt="JaggaPoint"
                            priority
                            className="h-auto w-[130px] object-contain sm:w-[150px]"
                        />
                    </Link>

                    <p className="hidden text-sm text-[#78847C] sm:block">
                        Land opportunities across Nepal
                    </p>

                    <Link
                        href="/profile"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#244638] transition hover:text-[#568568]"
                    >
                        <ArrowLeft size={16} />
                        Back to profile
                    </Link>
                </header>

                <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    <section>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                            Account security
                        </p>

                        <h1 className="mt-8 max-w-lg text-4xl font-semibold leading-tight tracking-tight text-[#193629] sm:text-5xl">
                            Verify your email to complete your account.
                        </h1>

                        <p className="mt-8 max-w-md text-base leading-8 text-[#78847C]">
                            Confirm your email address using the one-time
                            verification code sent to your inbox. This helps
                            keep your JaggaPoint account secure.
                        </p>

                        <div className="mt-12 flex max-w-md items-start gap-4 border-t border-[#DCDDD1] pt-7">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#E8F0E9] text-[#244638]">
                                <Mail size={19} />
                            </div>

                            <div className="min-w-0">
                                <h3 className="text-sm font-semibold text-[#193629]">
                                    Email verification
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                    Enter the six-digit code sent to your
                                    registered email address.
                                </p>
                            </div>
                        </div>

                        <div className="mt-14 hidden max-w-md border-l-2 border-[#B88755] bg-[#E8F0E9]/60 p-7 sm:block">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#94683D]">
                                Keep your account secure
                            </p>

                            <h3 className="mt-5 text-xl font-semibold leading-8 text-[#193629]">
                                Your account security matters.
                            </h3>

                            <p className="mt-4 text-sm leading-6 text-[#78847C]">
                                Never share your verification code with
                                anyone. JaggaPoint will never ask you to
                                disclose your OTP to another person.
                            </p>
                        </div>
                    </section>

                    <section className="min-w-0">
                        <div className="border border-[#E3E3D9] bg-white shadow-[0_12px_45px_rgba(25,54,41,0.045)]">
                            <div className="border-b border-[#EAEAE3] px-6 py-7 sm:px-9 sm:py-8">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#94683D]">
                                            Email verification
                                        </p>

                                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629]">
                                            Verify your email
                                        </h2>

                                        <p className="mt-3 max-w-md text-sm leading-6 text-[#78847C]">
                                            Enter the six-digit code sent to
                                            your registered email address.
                                        </p>
                                    </div>

                                    <div className="hidden h-12 w-12 shrink-0 items-center justify-center bg-[#F1E7D9] text-[#94683D] sm:flex">
                                        <ShieldCheck size={23} />
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 py-8 sm:px-9 sm:py-10">
                                <form
                                    onSubmit={handleVerify}
                                    className="space-y-8"
                                >
                                    <div>
                                        <div className="mb-6 flex items-center gap-3">
                                            <span className="flex h-7 w-7 items-center justify-center bg-[#E8F0E9] text-xs font-bold text-[#244638]">
                                                01
                                            </span>

                                            <h3 className="text-sm font-semibold text-[#193629]">
                                                Verification code
                                            </h3>

                                            <div className="h-px flex-1 bg-[#EAEAE3]" />
                                        </div>

                                        <label
                                            htmlFor="otp-0"
                                            className="mb-3 block text-sm font-medium text-[#34443B]"
                                        >
                                            Enter your six-digit OTP
                                        </label>

                                        <div className="flex items-center justify-between gap-2 sm:gap-3">
                                            {digits.map((digit, index) => (
                                                <input
                                                    key={index}
                                                    id={index === 0 ? "otp-0" : undefined}
                                                    ref={(element) => {
                                                        inputRefs.current[index] = element;
                                                    }}
                                                    type="text"
                                                    inputMode="numeric"
                                                    autoComplete={
                                                        index === 0
                                                            ? "one-time-code"
                                                            : "off"
                                                    }
                                                    pattern="[0-9]*"
                                                    maxLength={6}
                                                    aria-label={`Verification digit ${index + 1}`}
                                                    aria-invalid={Boolean(fieldError)}
                                                    value={digit}
                                                    disabled={isLoading || isResending}
                                                    onChange={(event) =>
                                                        handleChange(index, event)
                                                    }
                                                    onKeyDown={(event) =>
                                                        handleKeyDown(index, event)
                                                    }
                                                    onPaste={handlePaste}
                                                    className={`h-12 min-w-0 flex-1 border bg-white px-1 text-center text-lg font-semibold text-[#244638] outline-none transition focus:border-[#568568] focus:ring-4 focus:ring-[#E8F0E9] sm:h-14 sm:text-xl ${fieldError
                                                        ? "border-red-400"
                                                        : "border-[#E3E3D9]"
                                                        }`}
                                                />
                                            ))}
                                        </div>

                                        {fieldError && (
                                            <p
                                                role="alert"
                                                className="mt-3 text-sm text-red-600"
                                            >
                                                {fieldError}
                                            </p>
                                        )}

                                        <div className="mt-4 flex items-center gap-2 text-xs text-[#78847C]">
                                            <ShieldCheck
                                                size={15}
                                                className="shrink-0 text-[#568568]"
                                            />
                                            Keep your verification code private.
                                        </div>
                                    </div>

                                    <div className="border-t border-[#EAEAE3] pt-7">
                                        <div className="mb-5 flex items-center gap-3">
                                            <span className="flex h-7 w-7 items-center justify-center bg-[#F1E7D9] text-xs font-bold text-[#94683D]">
                                                02
                                            </span>

                                            <h3 className="text-sm font-semibold text-[#193629]">
                                                Confirm your identity
                                            </h3>

                                            <div className="h-px flex-1 bg-[#EAEAE3]" />
                                        </div>

                                        <div className="flex items-start gap-3 bg-[#F5F3EC] p-4">
                                            <ShieldCheck
                                                size={19}
                                                className="mt-0.5 shrink-0 text-[#568568]"
                                            />

                                            <p className="text-xs leading-6 text-[#78847C]">
                                                Enter the correct code to
                                                verify your email address and
                                                unlock your verified account
                                                features.
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={
                                            !isOtpComplete ||
                                            isLoading ||
                                            isResending
                                        }
                                        className="flex w-full items-center justify-center gap-2 bg-[#244638] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-4 focus:ring-[#E8F0E9] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        Verify email
                                        <ArrowRight size={17} />
                                    </button>
                                </form>

                                <div className="mt-8 border-t border-[#EAEAE3] pt-6 text-center">
                                    <p className="text-sm text-[#78847C]">
                                        Didn&apos;t receive the code?{" "}
                                        <button
                                            type="button"
                                            onClick={handleInitialSend}
                                            disabled={isResending || isLoading}
                                            className="font-semibold text-[#244638] transition hover:text-[#568568] disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {isResending ? (
                                                <span className="inline-flex items-center gap-1.5">
                                                    <RefreshCw
                                                        size={13}
                                                        className="animate-spin"
                                                    />
                                                    Sending...
                                                </span>
                                            ) : (
                                                "Resend OTP"
                                            )}
                                        </button>
                                    </p>

                                    <Link
                                        href="/profile"
                                        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#78847C] transition hover:text-[#244638]"
                                    >
                                        <ArrowLeft size={14} />
                                        Back to profile
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
