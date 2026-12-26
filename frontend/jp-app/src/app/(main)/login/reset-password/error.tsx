"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ResetPasswordErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function Error({
    error,
    reset,
}: ResetPasswordErrorProps) {
    useEffect(() => {
        console.error("Reset password page error:", error);
    }, [error]);

    return (
        <main className="min-h-screen bg-[#F5F3EC] px-5 py-10">
            <div className="mx-auto flex min-h-[80vh] max-w-6xl items-center justify-center">
                <div className="w-full max-w-lg rounded-3xl border border-[#E3E3D9] bg-white px-7 py-12 text-center shadow-sm sm:px-12">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F1E7D9]">
                        <AlertCircle size={30} className="text-[#94683D]" />
                    </div>

                    <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
                        Something went wrong
                    </p>

                    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#193629]">
                        Unable to load this page
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-[#78847C]">
                        We encountered an unexpected problem while loading
                        the password reset page. Please try again.
                    </p>

                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={reset}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#244638] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193629]"
                        >
                            <RefreshCw size={16} />
                            Try again
                        </button>

                        <Link
                            href="/login"
                            className="inline-flex items-center justify-center rounded-full border border-[#E3E3D9] px-7 py-3.5 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9]"
                        >
                            Back to sign in
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
