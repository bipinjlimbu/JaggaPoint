"use client";

import {
    Suspense,
    useEffect,
    useRef,
    useState,
    type FormEvent,
    type ChangeEvent,
    type KeyboardEvent,
    type ClipboardEvent,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowLeft,
    Mail,
    ShieldCheck,
    RefreshCw,
} from "lucide-react";

import {
    verifyPasswordResetOtp,
    resendPasswordResetOtp,
} from "@/services/authService";
import { useToast } from "@/components/toast/ToastProvider";
import VerifyOtpSkeleton from "@/components/skeleton/auth/VerifyOtpSkeleton";
import NavLogo from "@/images/NavLogo.png";
import { getAuthStatus } from "@/lib/authStatus";

const OTP_LENGTH = 6;

function getErrorMessage(error: unknown): string {
    if (typeof error === "string" && error.trim()) {
        return error;
    }

    if (error instanceof Error && error.message.trim()) {
        return error.message;
    }

    if (typeof error === "object" && error !== null) {
        if ("error" in error && typeof error.error === "string") {
            return error.error;
        }

        if ("detail" in error && typeof error.detail === "string") {
            return error.detail;
        }

        if ("message" in error && typeof error.message === "string") {
            return error.message;
        }

        if ("non_field_errors" in error) {
            const errors = error.non_field_errors;

            if (Array.isArray(errors) && typeof errors[0] === "string") {
                return errors[0];
            }

            if (typeof errors === "string") {
                return errors;
            }
        }
    }

    return "Something went wrong. Please try again.";
}

function VerifyOtpContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { showToast } = useToast();

    const email = searchParams.get("email") ?? "";

    const [isPageLoading, setIsPageLoading] = useState(true);
    const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
    const [submitting, setSubmitting] = useState(false);
    const [resending, setResending] = useState(false);

    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
    const redirectingRef = useRef(false);

    useEffect(() => {
        const checkAuthStatus = () => {
            if (getAuthStatus()) {
                if (!redirectingRef.current) {
                    redirectingRef.current = true;

                    showToast(
                        "You are already logged in, so you are not allowed to access this page.",
                        "error"
                    );

                    router.replace("/");
                }

                return;
            }

            if (!email.trim()) {
                router.replace("/login/forgot-password");
                return;
            }

            setIsPageLoading(false);
        };

        checkAuthStatus();

        window.addEventListener("auth-change", checkAuthStatus);

        return () => {
            window.removeEventListener("auth-change", checkAuthStatus);
        };
    }, [email, router, showToast]);

    const handleOtpChange = (
        index: number,
        event: ChangeEvent<HTMLInputElement>
    ) => {
        const value = event.target.value.replace(/\D/g, "");
        const nextOtp = [...otp];

        if (!value) {
            nextOtp[index] = "";
            setOtp(nextOtp);
            return;
        }

        const digits = value.split("");

        digits.slice(0, OTP_LENGTH - index).forEach((digit, offset) => {
            nextOtp[index + offset] = digit;
        });

        setOtp(nextOtp);

        const nextIndex = Math.min(index + digits.length, OTP_LENGTH - 1);
        inputRefs.current[nextIndex]?.focus();
    };

    const handleOtpKeyDown = (
        index: number,
        event: KeyboardEvent<HTMLInputElement>
    ) => {
        if (event.key === "Backspace") {
            event.preventDefault();

            const nextOtp = [...otp];

            if (nextOtp[index]) {
                nextOtp[index] = "";
                setOtp(nextOtp);
            } else if (index > 0) {
                nextOtp[index - 1] = "";
                setOtp(nextOtp);
                inputRefs.current[index - 1]?.focus();
            }
        }

        if (event.key === "ArrowLeft" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleOtpPaste = (event: ClipboardEvent<HTMLInputElement>) => {
        event.preventDefault();

        const digits = event.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, OTP_LENGTH);

        if (!digits) {
            return;
        }

        setOtp(
            digits
                .split("")
                .concat(Array(OTP_LENGTH).fill(""))
                .slice(0, OTP_LENGTH)
        );

        inputRefs.current[Math.min(digits.length, OTP_LENGTH - 1)]?.focus();
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (submitting || resending) {
            return;
        }

        const cleanOtp = otp.join("");

        if (!/^\d{6}$/.test(cleanOtp)) {
            showToast("Enter the six-digit OTP sent to your email.", "error");
            return;
        }

        setSubmitting(true);

        try {
            const response = await verifyPasswordResetOtp({
                email,
                otp: cleanOtp,
            });

            showToast(
                response?.message || "Email verified successfully.",
                "success"
            );

            router.push("/login/reset-password");
        } catch (error: unknown) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setSubmitting(false);
        }
    };

    const handleResendOtp = async () => {
        if (resending || submitting) {
            return;
        }

        setResending(true);

        try {
            const response = await resendPasswordResetOtp({ email });

            setOtp(Array(OTP_LENGTH).fill(""));

            showToast(
                response?.message || "A new OTP has been sent to your email.",
                "success"
            );

            inputRefs.current[0]?.focus();
        } catch (error: unknown) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setResending(false);
        }
    };

    if (isPageLoading || !email.trim() || redirectingRef.current) {
        return <VerifyOtpSkeleton />;
    }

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
                        href="/login/forgot-password"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#244638] transition hover:text-[#568568]"
                    >
                        <ArrowLeft size={16} />
                        Go back
                    </Link>
                </header>

                <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    <section>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                            Account recovery
                        </p>

                        <h1 className="mt-8 max-w-lg text-4xl font-semibold leading-tight tracking-tight text-[#193629] sm:text-5xl">
                            One last step to secure your account.
                        </h1>

                        <p className="mt-8 max-w-md text-base leading-8 text-[#78847C]">
                            Verify your email address using the one-time
                            verification code we sent you. Once verified,
                            you can create a new password.
                        </p>

                        <div className="mt-12 flex max-w-md items-start gap-4 border-t border-[#DCDDD1] pt-7">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F0E9] text-[#244638]">
                                <Mail size={19} />
                            </div>

                            <div className="min-w-0">
                                <h3 className="text-sm font-semibold text-[#193629]">
                                    Check your email
                                </h3>

                                <p className="mt-2 break-all text-sm leading-6 text-[#78847C]">
                                    {email}
                                </p>
                            </div>
                        </div>

                        <div className="mt-14 hidden max-w-md rounded-2xl bg-[#244638] p-7 text-white sm:block">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CBA477]">
                                Secure verification
                            </p>

                            <h3 className="mt-5 text-xl font-semibold leading-8">
                                Your account security matters to us.
                            </h3>

                            <p className="mt-7 text-sm leading-6 text-[#D6E4D9]">
                                Never share your verification code with
                                anyone. Use it only to recover your
                                JaggaPoint account.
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
                                            Verify your OTP
                                        </h2>

                                        <p className="mt-3 max-w-md text-sm leading-6 text-[#78847C]">
                                            Enter the six-digit code sent
                                            to your registered email address.
                                        </p>
                                    </div>

                                    <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F1E7D9] text-[#94683D] sm:flex">
                                        <ShieldCheck size={23} />
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 py-8 sm:px-9 sm:py-10">
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-8"
                                    noValidate
                                >
                                    <div>
                                        <div className="mb-6 flex items-center gap-3">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8F0E9] text-xs font-bold text-[#244638]">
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
                                            {otp.map((digit, index) => (
                                                <input
                                                    key={index}
                                                    id={index === 0 ? "otp-0" : undefined}
                                                    ref={(element) => {
                                                        inputRefs.current[index] = element;
                                                    }}
                                                    type="text"
                                                    inputMode="numeric"
                                                    autoComplete={
                                                        index === 0 ? "one-time-code" : "off"
                                                    }
                                                    maxLength={1}
                                                    value={digit}
                                                    disabled={submitting || resending}
                                                    aria-label={`OTP digit ${index + 1}`}
                                                    onChange={(event) =>
                                                        handleOtpChange(index, event)
                                                    }
                                                    onKeyDown={(event) =>
                                                        handleOtpKeyDown(index, event)
                                                    }
                                                    onPaste={handleOtpPaste}
                                                    onFocus={(event) =>
                                                        event.currentTarget.select()
                                                    }
                                                    className="h-12 min-w-0 flex-1 rounded-lg border border-[#E3E3D9] bg-white px-1 text-center text-lg font-semibold text-[#244638] outline-none transition focus:border-[#568568] focus:ring-4 focus:ring-[#E8F0E9] disabled:cursor-not-allowed disabled:bg-[#F5F3EC] sm:h-14 sm:text-xl"
                                                />
                                            ))}
                                        </div>

                                        <div className="mt-4 flex items-center gap-2 text-xs text-[#78847C]">
                                            <ShieldCheck
                                                size={15}
                                                className="shrink-0 text-[#568568]"
                                            />
                                            Your OTP expires after 10 minutes.
                                        </div>
                                    </div>

                                    <div className="border-t border-[#EAEAE3] pt-7">
                                        <div className="mb-5 flex items-center gap-3">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F1E7D9] text-xs font-bold text-[#94683D]">
                                                02
                                            </span>

                                            <h3 className="text-sm font-semibold text-[#193629]">
                                                Confirm your identity
                                            </h3>

                                            <div className="h-px flex-1 bg-[#EAEAE3]" />
                                        </div>

                                        <div className="flex items-start gap-3 rounded-lg bg-[#F5F3EC] p-4">
                                            <ShieldCheck
                                                size={19}
                                                className="mt-0.5 shrink-0 text-[#568568]"
                                            />

                                            <p className="text-xs leading-6 text-[#78847C]">
                                                Enter the correct code to
                                                verify your email and
                                                continue to the password
                                                reset process.
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={submitting || resending}
                                        className="flex w-full items-center justify-center gap-2 bg-[#244638] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-4 focus:ring-[#E8F0E9] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {submitting ? (
                                            <>
                                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                                Verifying...
                                            </>
                                        ) : (
                                            "Verify OTP"
                                        )}
                                    </button>
                                </form>

                                <div className="mt-8 border-t border-[#EAEAE3] pt-6 text-center">
                                    <p className="text-sm text-[#78847C]">
                                        Didn't receive the code?{" "}
                                        <button
                                            type="button"
                                            onClick={handleResendOtp}
                                            disabled={resending || submitting}
                                            className="font-semibold text-[#244638] transition hover:text-[#568568] disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {resending ? (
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
                                        href="/login/forgot-password"
                                        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#78847C] transition hover:text-[#244638]"
                                    >
                                        <ArrowLeft size={14} />
                                        Back to forgot password
                                    </Link>
                                </div>

                                <div className="mt-8 border-t border-[#EAEAE3] pt-6 text-center">
                                    <p className="text-sm text-[#78847C]">
                                        Remember your password?{" "}
                                        <Link
                                            href="/login"
                                            className="font-semibold text-[#244638] transition hover:text-[#568568]"
                                        >
                                            Back to sign in
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

export default function VerifyOtpPage() {
    return (
        <Suspense fallback={<VerifyOtpSkeleton />}>
            <VerifyOtpContent />
        </Suspense>
    );
}
