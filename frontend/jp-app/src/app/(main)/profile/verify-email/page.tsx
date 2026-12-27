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
import { useRouter } from "next/navigation";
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
            <main className="flex min-h-[75vh] items-center justify-center bg-[#F5F3EC] px-5 py-16">
                <section className="w-full max-w-lg rounded-3xl border border-[#E3E3D9] bg-white p-8 text-center shadow-[0_12px_40px_rgba(25,54,41,0.06)] sm:p-10">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F1E7D9] text-[#94683D]">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-8 w-8"
                            aria-hidden="true"
                        >
                            <path
                                d="M12 8v4m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                    <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
                        Account verification
                    </p>

                    <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#193629]">
                        Unable to check your account
                    </h1>

                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#78847C]">
                        We couldn&apos;t retrieve your account verification
                        status. Please try again.
                    </p>

                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-[#244638] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-2 focus:ring-[#568568] focus:ring-offset-2 sm:w-auto"
                    >
                        Try again
                    </button>

                    <div className="mt-6 border-t border-[#E3E3D9] pt-5">
                        <Link
                            href="/profile"
                            className="text-sm font-semibold text-[#355D49] transition hover:text-[#193629]"
                        >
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
        <main className="relative overflow-hidden bg-[#F5F3EC] px-5 py-14 sm:px-8 sm:py-20">
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border border-[#B88755]/15" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#B88755]/15" />
            <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-[#244638]/10" />

            <div className="relative mx-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#E3E3D9] bg-white shadow-[0_24px_80px_rgba(25,54,41,0.08)] lg:grid-cols-[0.9fr_1.1fr]">
                <aside className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#193629] p-8 text-white sm:p-10 lg:min-h-[620px] lg:p-12">
                    <div className="pointer-events-none absolute -right-28 -top-20 h-80 w-80 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-16 -top-8 h-56 w-56 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#568568]/10 blur-2xl" />

                    <div className="relative">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M3 10.5 12 3l9 7.5M5.5 9v11h13V9M9 20v-6h6v6"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>

                            <span className="text-lg font-bold tracking-tight">
                                JaggaPoint
                            </span>
                        </div>

                        <div className="mt-14 max-w-sm lg:mt-24">
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#CBA477]">
                                Your account, protected
                            </p>

                            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                                A verified account builds a stronger foundation.
                            </h1>

                            <p className="mt-5 text-sm leading-7 text-white/65">
                                Confirm your email address to access your
                                JaggaPoint account features and continue with
                                confidence.
                            </p>
                        </div>
                    </div>

                    <div className="relative mt-12 border-t border-white/15 pt-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#CBA477]">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="m9 12 2 2 4-4"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-white">
                                    Secure account access
                                </p>
                                <p className="mt-1 text-xs text-white/50">
                                    A simple step to protect your account.
                                </p>
                            </div>
                        </div>
                    </div>
                </aside>

                <section className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
                    <div className="mx-auto w-full max-w-md">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F0E9] text-[#244638]">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-7 w-7"
                                aria-hidden="true"
                            >
                                <rect
                                    x="3"
                                    y="5"
                                    width="18"
                                    height="14"
                                    rx="2.5"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                />
                                <path
                                    d="m4 7 8 6 8-6"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        <div className="mt-7">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
                                Email verification
                            </p>

                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#193629] sm:text-4xl">
                                Verify your email
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-[#78847C]">
                                Enter the six-digit verification code sent to
                                your email address. The code expires after a
                                limited time.
                            </p>
                        </div>

                        <form onSubmit={handleVerify} className="mt-9">
                            <label
                                htmlFor="otp-0"
                                className="mb-3 block text-sm font-semibold text-[#244638]"
                            >
                                Verification code
                            </label>

                            <div className="flex justify-between gap-2 sm:gap-3">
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
                                        className={`h-12 min-w-0 flex-1 rounded-xl border bg-[#F5F3EC] text-center text-xl font-bold text-[#193629] outline-none transition focus:border-[#568568] focus:bg-white focus:ring-4 focus:ring-[#568568]/10 sm:h-14 sm:max-w-12 ${fieldError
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

                            <button
                                type="submit"
                                disabled={
                                    !isOtpComplete || isLoading || isResending
                                }
                                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#244638] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-2 focus:ring-[#568568] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Verify email
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M5 12h14m-6-6 6 6-6 6"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </form>

                        <div className="mt-7 rounded-2xl border border-[#E3E3D9] bg-[#F5F3EC]/70 px-4 py-4">
                            <p className="text-center text-sm text-[#78847C]">
                                Didn&apos;t receive the code?{" "}
                                <button
                                    type="button"
                                    onClick={handleInitialSend}
                                    disabled={isResending || isLoading}
                                    className="font-bold text-[#355D49] transition hover:text-[#193629] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isResending ? "Sending..." : "Resend OTP"}
                                </button>
                            </p>
                        </div>

                        <div className="mt-8 border-t border-[#E3E3D9] pt-6">
                            <Link
                                href="/profile"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-[#355D49] transition hover:text-[#193629]"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="m15 18-6-6 6-6"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                Back to profile
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}