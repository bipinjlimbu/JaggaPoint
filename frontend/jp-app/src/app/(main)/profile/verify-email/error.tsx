"use client";

import Link from "next/link";

export default function VerifyEmailError({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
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
                    Something went wrong
                </p>

                <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#193629] sm:text-3xl">
                    Verification page unavailable
                </h1>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[#78847C]">
                    We couldn&apos;t load the email verification page. Please
                    try again. Your account information has not been changed
                    by this error.
                </p>

                <button
                    type="button"
                    onClick={reset}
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