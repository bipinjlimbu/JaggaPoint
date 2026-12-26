"use client";

import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";

import { requestPasswordResetOtp } from "@/services/authService";
import { useToast } from "@/components/toast/ToastProvider";
import ForgotPasswordSkeleton from "@/components/skeleton/auth/ForgotPasswordSkeleton";
import type { ForgotPasswordPayload } from "@/types/auth";
import FooterLogo from "@/images/FooterLogo.png";
import { getAuthStatus } from "@/lib/authStatus";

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
    }

    return "We couldn't send the password-reset OTP. Please try again.";
}

export default function ForgotPasswordPage() {
    const router = useRouter();
    const { showToast } = useToast();

    const [isPageLoading, setIsPageLoading] = useState(true);
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const checkAuthStatus = () => {
            if (getAuthStatus()) {
                showToast(
                    "You are already logged in, so you are not allowed to access this page.",
                    "error"
                );
                router.replace("/");
                return;
            }

            setIsPageLoading(false);
        };

        checkAuthStatus();

        window.addEventListener("auth-change", checkAuthStatus);

        return () => {
            window.removeEventListener("auth-change", checkAuthStatus);
        };
    }, [router, showToast]);

    const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const payload: ForgotPasswordPayload = {
            email: email.trim(),
        };

        setLoading(true);

        try {
            const response = await requestPasswordResetOtp(payload);

            showToast(
                response.message || "Password-reset OTP sent successfully.",
                "success"
            );

            router.push(
                `/login/verify-otp?email=${encodeURIComponent(payload.email)}`
            );
        } catch (error: unknown) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setLoading(false);
        }
    };

    if (isPageLoading) {
        return <ForgotPasswordSkeleton />;
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#F5F3EC] px-4 py-10 text-[#244638] sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full border border-[#E3E3D9] opacity-70" />
            <div className="pointer-events-none absolute -right-20 top-32 h-[300px] w-[300px] rounded-full border border-[#E3E3D9] opacity-70" />

            <div className="relative mx-auto max-w-7xl">
                <header className="mb-12 flex items-center justify-between border-b border-[#DCDDD1] pb-6 sm:mb-16">
                    <Link href="/" aria-label="JaggaPoint home">
                        <Image
                            src={FooterLogo}
                            alt="JaggaPoint"
                            priority
                            className="h-auto w-[130px] object-contain sm:w-[150px]"
                        />
                    </Link>

                    <p className="hidden text-sm text-[#78847C] sm:block">
                        Land opportunities across Nepal
                    </p>

                    <Link
                        href="/login"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#244638] transition hover:text-[#568568]"
                    >
                        <ArrowLeft size={16} />
                        Sign in
                    </Link>
                </header>

                <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    <section>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                            Account recovery
                        </p>

                        <h1 className="mt-8 max-w-lg text-4xl font-semibold leading-tight tracking-tight text-[#193629] sm:text-5xl">
                            A fresh start begins with a secure account.
                        </h1>

                        <p className="mt-8 max-w-md text-base leading-8 text-[#78847C]">
                            Forgot your password? Recover access to your
                            JaggaPoint account through a simple email
                            verification process.
                        </p>

                        <div className="mt-12 flex max-w-md items-start gap-4 border-t border-[#DCDDD1] pt-7">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F0E9] text-[#244638]">
                                <Mail size={19} />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-[#193629]">
                                    Verify your email address
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                    We'll send a one-time password-reset
                                    code to the email address registered
                                    with your account.
                                </p>
                            </div>
                        </div>

                        <div className="mt-14 hidden max-w-md rounded-2xl bg-[#244638] p-7 text-white sm:block">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CBA477]">
                                Your next opportunity
                            </p>

                            <h3 className="mt-5 text-xl font-semibold leading-8">
                                Get back to discovering land opportunities
                                across Nepal.
                            </h3>

                            <p className="mt-7 text-sm text-[#D6E4D9]">
                                JaggaPoint · A simpler way to find land.
                            </p>
                        </div>
                    </section>

                    <section className="min-w-0">
                        <div className="border border-[#E3E3D9] bg-white shadow-[0_12px_45px_rgba(25,54,41,0.045)]">
                            <div className="border-b border-[#EAEAE3] px-6 py-7 sm:px-9 sm:py-8">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#94683D]">
                                            Password assistance
                                        </p>

                                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629]">
                                            Forgot password?
                                        </h2>

                                        <p className="mt-3 max-w-md text-sm leading-6 text-[#78847C]">
                                            Enter your registered email
                                            address to receive a password
                                            reset code.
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
                                                Email verification
                                            </h3>

                                            <div className="h-px flex-1 bg-[#EAEAE3]" />
                                        </div>

                                        <label
                                            htmlFor="email"
                                            className="mb-2 block text-sm font-medium text-[#34443B]"
                                        >
                                            Registered email address
                                        </label>

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            value={email}
                                            onChange={handleEmailChange}
                                            placeholder="Enter your registered email"
                                            disabled={loading}
                                            className="w-full rounded-lg border border-[#E3E3D9] bg-white px-4 py-3.5 text-sm text-[#244638] outline-none transition placeholder:text-[#A0A9A1] focus:border-[#568568] focus:ring-4 focus:ring-[#E8F0E9] disabled:cursor-not-allowed disabled:bg-[#F5F3EC]"
                                        />

                                        <p className="mt-3 text-xs leading-5 text-[#78847C]">
                                            Make sure you enter the email
                                            address associated with your
                                            JaggaPoint account.
                                        </p>
                                    </div>

                                    <div className="border-t border-[#EAEAE3] pt-7">
                                        <div className="mb-5 flex items-center gap-3">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F1E7D9] text-xs font-bold text-[#94683D]">
                                                02
                                            </span>

                                            <h3 className="text-sm font-semibold text-[#193629]">
                                                Secure recovery
                                            </h3>

                                            <div className="h-px flex-1 bg-[#EAEAE3]" />
                                        </div>

                                        <div className="flex items-start gap-3 rounded-lg bg-[#F5F3EC] p-4">
                                            <ShieldCheck
                                                size={19}
                                                className="mt-0.5 shrink-0 text-[#568568]"
                                            />

                                            <p className="text-xs leading-6 text-[#78847C]">
                                                After submitting your email,
                                                you'll receive a one-time
                                                verification code. Use that
                                                code to continue the password
                                                recovery process.
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="flex w-full items-center justify-center gap-2 bg-[#244638] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-4 focus:ring-[#E8F0E9] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {loading
                                            ? "Sending OTP..."
                                            : "Send reset OTP"}
                                    </button>
                                </form>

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
