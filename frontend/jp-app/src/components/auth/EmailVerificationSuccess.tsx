"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import NavLogo from "@/images/NavLogo.png";

export default function EmailVerificationSuccess() {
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
                        Profile
                    </Link>
                </header>

                <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    <section>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                            Account security
                        </p>

                        <h1 className="mt-8 max-w-lg text-4xl font-semibold leading-tight tracking-tight text-[#193629] sm:text-5xl">
                            Your account has a stronger foundation.
                        </h1>

                        <p className="mt-8 max-w-md text-base leading-8 text-[#78847C]">
                            Your email address has been confirmed. You can
                            now continue using your verified JaggaPoint
                            account.
                        </p>

                        <div className="mt-12 flex max-w-md items-start gap-4 border-t border-[#DCDDD1] pt-7">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#E8F0E9] text-[#244638]">
                                <ShieldCheck size={19} />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-[#193629]">
                                    Email successfully verified
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                    Your email verification is complete.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="border border-[#E3E3D9] bg-white shadow-[0_12px_45px_rgba(25,54,41,0.045)]">
                        <div className="border-b border-[#EAEAE3] px-6 py-7 sm:px-9 sm:py-8">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#94683D]">
                                Verification complete
                            </p>

                            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629]">
                                Email verified
                            </h2>

                            <p className="mt-3 max-w-md text-sm leading-6 text-[#78847C]">
                                Your email address has been successfully
                                verified and your account is ready.
                            </p>
                        </div>

                        <div className="px-6 py-8 sm:px-9 sm:py-10">
                            <div className="flex items-start gap-4 border-l-2 border-[#568568] bg-[#E8F0E9]/50 p-5">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#E8F0E9] text-[#244638]">
                                    <ShieldCheck size={21} />
                                </div>

                                <div>
                                    <h3 className="text-sm font-semibold text-[#193629]">
                                        Verification successful
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                        Your account email is now verified.
                                        You can access the features available
                                        to verified accounts.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 border-t border-[#EAEAE3] pt-7">
                                <p className="text-sm leading-6 text-[#78847C]">
                                    You will be redirected to your profile
                                    shortly.
                                </p>

                                <Link
                                    href="/profile"
                                    className="mt-6 flex w-full items-center justify-center gap-2 bg-[#244638] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#193629]"
                                >
                                    Continue to profile
                                    <ArrowRight size={17} />
                                </Link>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
