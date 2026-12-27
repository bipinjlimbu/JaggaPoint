"use client";

import Link from "next/link";
import Image from "next/image";
import {
    ArrowLeft,
    ArrowRight,
    RefreshCw,
    ShieldAlert,
} from "lucide-react";
import NavLogo from "@/images/NavLogo.png";

type EmailVerificationFailedProps = {
    message: string;
    isResending: boolean;
    onResend: () => void;
};

export default function EmailVerificationFailed({
    message,
    isResending,
    onResend,
}: EmailVerificationFailedProps) {
    return (
        <main className="min-h-screen bg-[#F5F3EC] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="mx-auto max-w-7xl">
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
                            Let&apos;s get your account verified.
                        </h1>

                        <p className="mt-8 max-w-md text-base leading-8 text-[#78847C]">
                            The verification code could not be confirmed.
                            Request a fresh code and try again to complete
                            your email verification.
                        </p>

                        <div className="mt-12 flex max-w-md items-start gap-4 border-t border-[#DCDDD1] pt-7">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#F1E7D9] text-[#94683D]">
                                <ShieldAlert size={19} />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-[#193629]">
                                    Verification unsuccessful
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                    Check the message and request another
                                    verification code if needed.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="min-w-0">
                        <div className="border border-[#E3E3D9] bg-white shadow-[0_12px_45px_rgba(25,54,41,0.045)]">
                            <div className="border-b border-[#EAEAE3] px-6 py-7 sm:px-9 sm:py-8">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#94683D]">
                                    Email verification
                                </p>

                                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629]">
                                    Verification failed
                                </h2>

                                <p className="mt-3 max-w-md text-sm leading-6 text-[#78847C]">
                                    We couldn&apos;t verify your email using
                                    the submitted verification code.
                                </p>
                            </div>

                            <div className="px-6 py-8 sm:px-9 sm:py-10">
                                <div className="border-l-2 border-[#B88755] bg-[#F1E7D9]/50 p-5">
                                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#94683D]">
                                        Verification message
                                    </p>

                                    <p className="mt-3 text-sm leading-7 text-[#6D5945]">
                                        {message}
                                    </p>
                                </div>

                                <div className="mt-8 border-t border-[#EAEAE3] pt-7">
                                    <h3 className="text-sm font-semibold text-[#193629]">
                                        What can you do?
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#78847C]">
                                        Request a new verification code.
                                        Once you receive it, enter the new
                                        six-digit code on the verification
                                        page.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={onResend}
                                        disabled={isResending}
                                        className="mt-7 flex w-full items-center justify-center gap-2 bg-[#244638] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#193629] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isResending ? (
                                            <>
                                                <RefreshCw
                                                    size={16}
                                                    className="animate-spin"
                                                />
                                                Sending new code...
                                            </>
                                        ) : (
                                            <>
                                                Resend verification code
                                                <ArrowRight size={17} />
                                            </>
                                        )}
                                    </button>
                                </div>

                                <div className="mt-8 border-t border-[#EAEAE3] pt-6">
                                    <Link
                                        href="/profile"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-[#78847C] transition hover:text-[#244638]"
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
