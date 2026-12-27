"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
    AlertCircle,
    ArrowLeft,
    RefreshCw,
} from "lucide-react";

interface PrivacyErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function PrivacyError({
    error,
    reset,
}: PrivacyErrorProps) {
    useEffect(() => {
        console.error("Privacy page error:", error);
    }, [error]);

    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-[#F5F3EC] px-6 py-16">
            <div className="w-full max-w-xl rounded-[2rem] border border-[#E3E3D9] bg-white px-7 py-12 text-center shadow-[0_20px_60px_rgba(36,70,56,0.05)] sm:px-12">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F1E7D9] text-[#94683D]">
                    <AlertCircle size={30} strokeWidth={1.7} />
                </div>

                <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-[#94683D]">
                    Something went wrong
                </p>

                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629] sm:text-4xl">
                    We couldn't load the privacy policy.
                </h1>

                <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#78847C]">
                    An unexpected problem occurred while opening this page.
                    Please try again or return to the homepage.
                </p>

                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#244638] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193629]"
                    >
                        <RefreshCw size={16} />
                        Try again
                    </button>

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#244638]/25 px-7 py-3.5 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9]"
                    >
                        <ArrowLeft size={16} />
                        Back to home
                    </Link>
                </div>
            </div>
        </main>
    );
}
