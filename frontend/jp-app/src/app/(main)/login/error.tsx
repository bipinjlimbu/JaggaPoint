"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home, MapPin } from "lucide-react";
import Image from "next/image";

import FooterLogo from "@/images/FooterLogo.png";

interface LoginErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function LoginError({ error, reset }: LoginErrorProps) {
    useEffect(() => {
        console.error("Login page error:", error);
    }, [error]);

    return (
        <main className="flex justify-center bg-[#F5F3EC] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border border-[#E3E3D9] bg-white shadow-[0_12px_50px_rgba(36,70,56,0.08)] lg:grid-cols-[0.95fr_1.05fr]">
                {/* Left Visual Section */}
                <section className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-[#193629] px-6 py-7 sm:px-10 sm:py-9 lg:min-h-[550px] lg:px-12 lg:py-10 xl:px-14">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=90')",
                        }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-b from-[#193629]/85 via-[#193629]/50 to-[#193629]/95" />

                    <Link
                        href="/"
                        aria-label="JaggaPoint home"
                        className="relative z-10 inline-flex w-fit items-center"
                    >
                        <Image
                            src={FooterLogo}
                            alt="JaggaPoint"
                            priority
                            className="h-auto w-[140px] object-contain sm:w-[165px]"
                        />
                    </Link>

                    <div className="relative z-10 my-10 max-w-lg lg:my-auto lg:py-16">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#CBA477]/40 bg-[#193629]/50 px-3.5 py-2 text-[10px] font-semibold tracking-wide text-[#E8D2B4] backdrop-blur-sm sm:text-xs">
                            <MapPin size={14} />
                            YOUR LAND JOURNEY STARTS HERE
                        </span>

                        <h1 className="mt-6 text-3xl leading-[1.15] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                            Find your place.
                            <br />
                            <span className="font-serif font-medium italic text-[#CBA477]">
                                Build your future.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-md text-sm leading-7 text-white/80 sm:text-base">
                            Discover land opportunities across Nepal.
                            Your next opportunity is just around the corner.
                        </p>
                    </div>

                    <div className="relative z-10 hidden border-t border-white/20 pt-5 lg:block">
                        <p className="text-xs tracking-wide text-white/60">
                            JAGGAPOINT
                            <span className="mx-2 text-[#CBA477]">/</span>
                            A better way to discover land.
                        </p>
                    </div>
                </section>

                {/* Right Error Section */}
                <section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-12 xl:px-16">
                    <div className="w-full max-w-[420px] text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1E7D9]">
                            <AlertTriangle
                                size={27}
                                className="text-[#94683D]"
                            />
                        </div>

                        <p className="mt-7 text-xs font-bold tracking-[0.2em] text-[#B88755] uppercase">
                            Something went wrong
                        </p>

                        <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#193629] sm:text-3xl">
                            Unable to load login page
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-[#78847C]">
                            We encountered an unexpected problem while
                            loading this page. Please try again.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={reset}
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#244638] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-4 focus:ring-[#E8F0E9]"
                            >
                                <RefreshCw size={17} />
                                Try again
                            </button>

                            <Link
                                href="/"
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E3E3D9] px-5 py-3.5 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9]"
                            >
                                <Home size={17} />
                                Go home
                            </Link>
                        </div>

                        <div className="mt-9 rounded-xl border border-[#E3E3D9] bg-[#F5F3EC]/60 p-4 text-left">
                            <div className="flex items-start gap-3">
                                <MapPin
                                    size={19}
                                    className="mt-0.5 shrink-0 text-[#568568]"
                                />
                                <p className="text-xs leading-5 text-[#78847C]">
                                    If the problem continues, return to the
                                    homepage and try accessing your account
                                    again later.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}