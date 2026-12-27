import Link from "next/link";

export default function EmailVerificationSuccess() {
    return (
        <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#F5F3EC] px-5 py-16 sm:px-8">
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border border-[#B88755]/15" />
            <div className="pointer-events-none absolute -bottom-32 -left-28 h-80 w-80 rounded-full border border-[#244638]/10" />

            <section className="relative w-full max-w-lg rounded-[2rem] border border-[#E3E3D9] bg-white px-7 py-12 text-center shadow-[0_24px_80px_rgba(25,54,41,0.08)] sm:px-12 sm:py-14">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#E8F0E9] text-[#244638]">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-10 w-10"
                        aria-hidden="true"
                    >
                        <path
                            d="M5 12.5 10 17l9-10"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>

                <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
                    Verification complete
                </p>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#193629] sm:text-4xl">
                    Email verified!
                </h1>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#78847C]">
                    Your email address has been successfully verified.
                    Your JaggaPoint account is now ready to use.
                </p>

                <div className="mt-8 flex items-center justify-center gap-2 rounded-2xl border border-[#E3E3D9] bg-[#F5F3EC] px-4 py-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8F0E9] text-[#355D49]">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-4 w-4"
                            aria-hidden="true"
                        >
                            <path
                                d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinejoin="round"
                            />
                            <path
                                d="m9 12 2 2 4-4"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </span>

                    <span className="text-sm font-semibold text-[#355D49]">
                        Your account is verified
                    </span>
                </div>

                <p className="mt-7 text-xs text-[#78847C]">
                    Redirecting you to your profile shortly...
                </p>

                <Link
                    href="/profile"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#244638] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-2 focus:ring-[#568568] focus:ring-offset-2"
                >
                    Continue to profile
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-4 w-4"
                        aria-hidden="true"
                    >
                        <path
                            d="M5 12h14m-6-6 6 6-6 6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </Link>
            </section>
        </main>
    );
}