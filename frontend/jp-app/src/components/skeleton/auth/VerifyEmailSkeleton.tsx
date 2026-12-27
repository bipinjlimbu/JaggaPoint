export default function VerifyEmailSkeleton() {
    return (
        <main className="relative min-h-screen overflow-hidden bg-[#F5F3EC] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full border border-[#E3E3D9] opacity-70" />
            <div className="pointer-events-none absolute -right-20 top-32 h-[300px] w-[300px] rounded-full border border-[#E3E3D9] opacity-70" />

            <div className="relative mx-auto max-w-7xl">
                {/* Header skeleton */}
                <header className="mb-12 flex items-center justify-between border-b border-[#DCDDD1] pb-6 sm:mb-16">
                    <div className="h-9 w-32 animate-pulse bg-[#E3E3D9] sm:w-36" />

                    <div className="hidden h-3 w-48 animate-pulse bg-[#E3E3D9] sm:block" />

                    <div className="h-3 w-24 animate-pulse bg-[#E3E3D9]" />
                </header>

                <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    {/* Left information skeleton */}
                    <section>
                        <div className="h-3 w-36 animate-pulse bg-[#B88755]/30" />

                        <div className="mt-8 space-y-3">
                            <div className="h-10 w-full max-w-md animate-pulse bg-[#E3E3D9]" />
                            <div className="h-10 w-4/5 max-w-md animate-pulse bg-[#E3E3D9]" />
                            <div className="h-10 w-3/5 max-w-md animate-pulse bg-[#E3E3D9]" />
                        </div>

                        <div className="mt-8 space-y-2">
                            <div className="h-3 w-full max-w-sm animate-pulse bg-[#E3E3D9]" />
                            <div className="h-3 w-5/6 max-w-sm animate-pulse bg-[#E3E3D9]" />
                            <div className="h-3 w-4/6 max-w-sm animate-pulse bg-[#E3E3D9]" />
                        </div>

                        <div className="mt-12 flex max-w-md items-start gap-4 border-t border-[#DCDDD1] pt-7">
                            <div className="h-10 w-10 shrink-0 animate-pulse bg-[#E8F0E9]" />

                            <div className="flex-1 space-y-3 pt-1">
                                <div className="h-3 w-32 animate-pulse bg-[#E3E3D9]" />
                                <div className="h-3 w-48 max-w-full animate-pulse bg-[#E3E3D9]" />
                            </div>
                        </div>

                        <div className="mt-14 hidden max-w-md border-l-2 border-[#B88755]/30 bg-[#E8F0E9]/40 p-7 sm:block">
                            <div className="h-3 w-36 animate-pulse bg-[#B88755]/20" />

                            <div className="mt-5 h-6 w-4/5 animate-pulse bg-[#E3E3D9]" />

                            <div className="mt-4 space-y-2">
                                <div className="h-3 w-full animate-pulse bg-[#E3E3D9]" />
                                <div className="h-3 w-5/6 animate-pulse bg-[#E3E3D9]" />
                            </div>
                        </div>
                    </section>

                    {/* Verification card skeleton */}
                    <section className="min-w-0">
                        <div className="border border-[#E3E3D9] bg-white shadow-[0_12px_45px_rgba(25,54,41,0.045)]">
                            <div className="border-b border-[#EAEAE3] px-6 py-7 sm:px-9 sm:py-8">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="h-3 w-36 animate-pulse bg-[#B88755]/20" />

                                        <div className="mt-4 h-9 w-64 max-w-full animate-pulse bg-[#E8F0E9]" />

                                        <div className="mt-4 space-y-2">
                                            <div className="h-3 w-full max-w-sm animate-pulse bg-[#E3E3D9]" />
                                            <div className="h-3 w-4/5 max-w-sm animate-pulse bg-[#E3E3D9]" />
                                        </div>
                                    </div>

                                    <div className="hidden h-12 w-12 shrink-0 animate-pulse bg-[#F1E7D9] sm:block" />
                                </div>
                            </div>

                            <div className="px-6 py-8 sm:px-9 sm:py-10">
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="h-7 w-7 animate-pulse bg-[#E8F0E9]" />
                                    <div className="h-3 w-36 animate-pulse bg-[#E3E3D9]" />
                                    <div className="h-px flex-1 bg-[#EAEAE3]" />
                                </div>

                                <div className="mb-3 h-3 w-44 animate-pulse bg-[#E3E3D9]" />

                                <div className="flex items-center justify-between gap-2 sm:gap-3">
                                    {Array.from({ length: 6 }).map((_, index) => (
                                        <div
                                            key={index}
                                            className="h-12 min-w-0 flex-1 animate-pulse border border-[#E3E3D9] bg-[#F5F3EC] sm:h-14"
                                        />
                                    ))}
                                </div>

                                <div className="mt-4 h-3 w-48 animate-pulse bg-[#E3E3D9]" />

                                <div className="mt-8 border-t border-[#EAEAE3] pt-7">
                                    <div className="mb-5 flex items-center gap-3">
                                        <div className="h-7 w-7 animate-pulse bg-[#F1E7D9]" />
                                        <div className="h-3 w-40 animate-pulse bg-[#E3E3D9]" />
                                        <div className="h-px flex-1 bg-[#EAEAE3]" />
                                    </div>

                                    <div className="flex items-start gap-3 bg-[#F5F3EC] p-4">
                                        <div className="h-5 w-5 shrink-0 animate-pulse bg-[#E3E3D9]" />

                                        <div className="flex-1 space-y-2">
                                            <div className="h-3 w-full animate-pulse bg-[#E3E3D9]" />
                                            <div className="h-3 w-5/6 animate-pulse bg-[#E3E3D9]" />
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 h-14 w-full animate-pulse bg-[#244638]/15" />

                                <div className="mt-8 border-t border-[#EAEAE3] pt-6">
                                    <div className="mx-auto h-3 w-56 max-w-full animate-pulse bg-[#E3E3D9]" />
                                    <div className="mx-auto mt-5 h-3 w-28 animate-pulse bg-[#E3E3D9]" />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
