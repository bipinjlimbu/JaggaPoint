"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";

interface ServicesErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ServicesError({
    error,
    reset,
}: ServicesErrorProps) {
    useEffect(() => {
        console.error("Services page error:", error);
    }, [error]);

    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-[#F5F3EC] px-5 py-20">
            <div className="w-full max-w-xl border border-[#E3E3D9] bg-white px-6 py-12 text-center shadow-[0_12px_45px_rgba(25,54,41,0.04)] sm:px-12">
                <div className="mx-auto flex h-16 w-16 items-center justify-center bg-[#F1E7D9] text-[#94683D]">
                    <AlertCircle size={30} strokeWidth={1.6} />
                </div>

                <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                    Something went wrong
                </p>

                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629] sm:text-4xl">
                    We couldn't load our services.
                </h1>

                <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#78847C]">
                    An unexpected error occurred while displaying this page.
                    Please try again. If the problem continues, return to the
                    homepage and try later.
                </p>

                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => reset()}
                        className="inline-flex items-center justify-center gap-2 bg-[#244638] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#193629]"
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </button>

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 border border-[#244638]/25 px-7 py-4 text-sm font-semibold text-[#244638] transition hover:border-[#244638] hover:bg-[#F5F3EC]"
                    >
                        <ArrowLeft size={16} />
                        Back to Home
                    </Link>
                </div>
            </div>
        </main>
    );
}
