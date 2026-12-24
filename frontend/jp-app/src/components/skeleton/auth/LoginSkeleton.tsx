export default function LoginSkeleton() {
    return (
        <main className="flex justify-center bg-[#F5F3EC] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="grid w-full max-w-6xl animate-pulse overflow-hidden rounded-3xl border border-[#E3E3D9] bg-white shadow-[0_12px_50px_rgba(36,70,56,0.08)] lg:grid-cols-[0.95fr_1.05fr]">
                {/* Left Visual Skeleton */}
                <section className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-[#244638] px-6 py-7 sm:px-10 sm:py-9 lg:min-h-[650px] lg:px-12 lg:py-10 xl:px-14">
                    <div className="h-10 w-36 rounded-lg bg-white/15 sm:w-40" />

                    <div className="my-10 max-w-lg lg:my-auto lg:py-16">
                        <div className="h-7 w-48 rounded-full bg-white/15" />
                        <div className="mt-7 h-10 w-4/5 rounded-lg bg-white/15 sm:h-12" />
                        <div className="mt-3 h-10 w-3/5 rounded-lg bg-[#CBA477]/30 sm:h-12" />

                        <div className="mt-6 space-y-3">
                            <div className="h-3 w-full rounded-full bg-white/15" />
                            <div className="h-3 w-5/6 rounded-full bg-white/15" />
                            <div className="h-3 w-2/3 rounded-full bg-white/15" />
                        </div>

                        <div className="mt-8 flex flex-wrap gap-5">
                            <div className="h-5 w-32 rounded-full bg-white/15" />
                            <div className="h-5 w-28 rounded-full bg-white/15" />
                        </div>
                    </div>

                    <div className="hidden border-t border-white/15 pt-5 lg:block">
                        <div className="h-3 w-52 rounded-full bg-white/15" />
                    </div>
                </section>

                {/* Right Form Skeleton */}
                <section className="flex items-center justify-center px-5 py-10 sm:px-10 sm:py-12 lg:px-12 xl:px-16">
                    <div className="w-full max-w-[420px]">
                        <div className="mb-8">
                            <div className="mb-6 h-11 w-11 rounded-xl bg-[#E8F0E9]" />
                            <div className="h-3 w-28 rounded-full bg-[#F1E7D9]" />
                            <div className="mt-4 h-8 w-64 max-w-full rounded-lg bg-[#E3E3D9]" />
                            <div className="mt-4 h-3 w-full rounded-full bg-[#E3E3D9]" />
                            <div className="mt-2 h-3 w-4/5 rounded-full bg-[#E3E3D9]" />
                        </div>

                        <div className="space-y-5">
                            <div>
                                <div className="mb-3 h-4 w-32 rounded-full bg-[#E3E3D9]" />
                                <div className="h-[50px] w-full rounded-xl border border-[#E3E3D9] bg-white" />
                            </div>

                            <div>
                                <div className="mb-3 h-4 w-20 rounded-full bg-[#E3E3D9]" />
                                <div className="h-[50px] w-full rounded-xl border border-[#E3E3D9] bg-white" />
                            </div>

                            <div className="h-[50px] w-full rounded-xl bg-[#E8F0E9]" />
                        </div>

                        <div className="my-7 flex items-center gap-4">
                            <div className="h-px flex-1 bg-[#E3E3D9]" />
                            <div className="h-3 w-32 rounded-full bg-[#E3E3D9]" />
                            <div className="h-px flex-1 bg-[#E3E3D9]" />
                        </div>

                        <div className="flex justify-center gap-2">
                            <div className="h-4 w-36 rounded-full bg-[#E3E3D9]" />
                            <div className="h-4 w-28 rounded-full bg-[#F1E7D9]" />
                        </div>

                        <div className="mt-8 flex gap-3 rounded-xl border border-[#E3E3D9] bg-[#F5F3EC]/60 p-4">
                            <div className="h-5 w-5 shrink-0 rounded-full bg-[#E8F0E9]" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-full rounded-full bg-[#E3E3D9]" />
                                <div className="h-3 w-5/6 rounded-full bg-[#E3E3D9]" />
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}