"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import FooterLogo from "@/images/FooterLogo.png";

interface RegisterErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function RegisterError({
    error,
    reset,
}: RegisterErrorProps) {
    useEffect(() => {
        console.error("Register page error:", error);
    }, [error]);

    return (
        <main className="bg-[#F5F3EC] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-[#E3E3D9] bg-white shadow-xl shadow-[#193629]/5 lg:grid-cols-2">
                <section className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#193629] p-8 text-white sm:p-12 lg:min-h-[500px]">
                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#568568]/20" />
                    <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#B88755]/15" />

                    <div className="relative">
                        <Link
                            href="/"
                            aria-label="JaggaPoint home"
                            className="inline-flex w-fit items-center"
                        >
                            <Image
                                src={FooterLogo}
                                alt="JaggaPoint"
                                priority
                                className="h-auto w-[150px] object-contain sm:w-[170px]"
                            />
                        </Link>

                        <div className="mt-16">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#CBA477]">
                                JaggaPoint
                            </p>

                            <h1 className="mt-4 max-w-md text-4xl font-bold leading-tight sm:text-5xl">
                                Your land journey starts here.
                            </h1>

                            <p className="mt-5 max-w-md text-sm leading-7 text-[#D5E2D8]">
                                Discover opportunities, connect with sellers,
                                and find the right land across Nepal.
                            </p>
                        </div>
                    </div>

                    <p className="relative mt-12 text-sm text-[#D5E2D8]">
                        Find your land. Build your future.
                    </p>
                </section>

                <section className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
                    <div className="w-full max-w-md text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F1E7D9] text-[#94683D]">
                            <AlertTriangle size={30} />
                        </div>

                        <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#193629] sm:text-3xl">
                            Something went wrong
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#78847C]">
                            We couldn't load the registration page properly.
                            Please try again.
                        </p>

                        {error.digest && (
                            <p className="mt-4 text-xs text-[#A0A9A2]">
                                Error reference: {error.digest}
                            </p>
                        )}

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                            <button
                                type="button"
                                onClick={reset}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#244638] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#193629]"
                            >
                                <RefreshCw size={17} />
                                Try again
                            </button>

                            <Link
                                href="/"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#244638] px-6 py-3 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9]"
                            >
                                <Home size={17} />
                                Go home
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}