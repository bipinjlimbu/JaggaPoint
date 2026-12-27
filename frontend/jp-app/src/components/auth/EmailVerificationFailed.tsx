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
        <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#F5F3EC] px-5 py-16 sm:px-8">
            <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border border-[#B88755]/15" />
            <div className="pointer-events-none absolute -bottom-32 -left-28 h-80 w-80 rounded-full border border-[#244638]/10" />

            <section className="relative w-full max-w-lg rounded-[2rem] border border-[#E3E3D9] bg-white px-7 py-12 text-center shadow-[0_24px_80px_rgba(25,54,41,0.08)] sm:px-12 sm:py-14">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#F1E7D9] text-[#94683D]">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-10 w-10"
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

                <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
                    Verification unsuccessful
                </p>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#193629] sm:text-4xl">
                    Verification failed
                </h1>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#78847C]">
                    We couldn&apos;t verify your email address using that
                    verification code.
                </p>

                <div className="mt-7 rounded-2xl border border-[#E8D8C5] bg-[#F1E7D9]/60 px-5 py-4 text-left">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#94683D]">
                        What went wrong?
                    </p>

                    <p className="mt-2 text-sm leading-6 text-[#6D5945]">
                        {message}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onResend}
                    disabled={isResending}
                    className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#244638] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-2 focus:ring-[#568568] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isResending ? (
                        <>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-4 w-4 animate-spin"
                                aria-hidden="true"
                            >
                                <circle
                                    cx="12"
                                    cy="12"
                                    r="9"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    className="opacity-25"
                                />
                                <path
                                    d="M21 12a9 9 0 0 0-9-9"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                            </svg>
                            Sending new code...
                        </>
                    ) : (
                        <>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-4 w-4"
                                aria-hidden="true"
                            >
                                <path
                                    d="M20 7v5h-5M4 17v-5h5m-4.5-2A8 8 0 0 1 18 7l2 5M4 12l2 5a8 8 0 0 0 13.5-1"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            Resend verification code
                        </>
                    )}
                </button>

                <p className="mt-5 text-xs leading-6 text-[#78847C]">
                    Request a new code and try verifying your email again.
                </p>

                <div className="mt-8 border-t border-[#E3E3D9] pt-6">
                    <a
                        href="/profile"
                        className="text-sm font-semibold text-[#355D49] transition hover:text-[#193629]"
                    >
                        Back to profile
                    </a>
                </div>
            </section>
        </main>
    );
}
