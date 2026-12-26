"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, ArrowLeft } from "lucide-react";

interface VerifyOtpErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function VerifyOtpError({
    error,
    reset,
}: VerifyOtpErrorProps) {
    useEffect(() => {
        console.error("Verify OTP Page Error:", error);
    }, [error]);

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F5F3EC] px-4 py-12">
            <div className="w-full max-w-lg border border-[#E3E3D9] bg-white px-6 py-12 text-center shadow-[0_12px_45px_rgba(25,54,41,0.045)] sm:px-10">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F1E7D9] text-[#94683D]">
                    <AlertCircle size={30} />
                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                    Something went wrong
                </p>

                <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#193629] sm:text-3xl">
                    Unable to verify your email
                </h1>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#78847C]">
                    We couldn't load the email verification page.
                    Please try again. If the problem continues,
                    restart the password recovery process.
                </p>

                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => reset()}
                        className="inline-flex items-center justify-center gap-2 bg-[#244638] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-4 focus:ring-[#E8F0E9]"
                    >
                        <RefreshCw size={16} />
                        Try again
                    </button>

                    <Link
                        href="/login/forgot-password"
                        className="inline-flex items-center justify-center gap-2 border border-[#244638] px-6 py-3.5 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9]"
                    >
                        <ArrowLeft size={16} />
                        Restart recovery
                    </Link>
                </div>

                <p className="mt-9 border-t border-[#EAEAE3] pt-6 text-xs text-[#A0A9A1]">
                    JaggaPoint · Land opportunities across Nepal
                </p>
            </div>
        </main>
    );
}
