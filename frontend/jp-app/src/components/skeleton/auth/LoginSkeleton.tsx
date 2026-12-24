export default function LoginSkeleton() {
    return (
        <main className="min-h-screen animate-pulse bg-[#F5F3EC] lg:grid lg:grid-cols-2">
            {/* Left Section */}
            <section className="relative hidden min-h-screen overflow-hidden bg-[#193629] lg:flex lg:items-center lg:justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-[#193629] via-[#244638] to-[#355D49]" />
                <div className="relative z-10 w-full max-w-xl px-12">
                    <div className="mb-16 h-12 w-44 rounded-lg bg-white/15" />
                    <div className="mb-5 h-10 w-4/5 rounded-lg bg-white/15" />
                    <div className="mb-3 h-10 w-3/5 rounded-lg bg-white/15" />
                    <div className="mt-8 space-y-3">
                        <div className="h-4 w-full rounded-full bg-white/10" />
                        <div className="h-4 w-5/6 rounded-full bg-white/10" />
                        <div className="h-4 w-2/3 rounded-full bg-white/10" />
                    </div>
                    <div className="mt-12 flex gap-10">
                        <div className="h-14 w-32 rounded-xl bg-white/10" />
                        <div className="h-14 w-32 rounded-xl bg-white/10" />
                    </div>
                </div>
            </section>

            {/* Right Section */}
            <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">
                <div className="w-full max-w-md">
                    <div className="mb-10 flex justify-center lg:hidden">
                        <div className="h-10 w-36 rounded-lg bg-[#E8F0E9]" />
                    </div>

                    <div className="mb-8">
                        <div className="mb-5 h-9 w-9 rounded-full bg-[#E8F0E9]" />
                        <div className="mb-3 h-8 w-56 rounded-lg bg-[#E3E3D9]" />
                        <div className="h-4 w-64 max-w-full rounded-full bg-[#E3E3D9]" />
                    </div>

                    <div className="space-y-6">
                        <div>
                            <div className="mb-2 h-4 w-28 rounded-full bg-[#E3E3D9]" />
                            <div className="h-12 w-full rounded-xl border border-[#E3E3D9] bg-white" />
                        </div>

                        <div>
                            <div className="mb-2 h-4 w-20 rounded-full bg-[#E3E3D9]" />
                            <div className="h-12 w-full rounded-xl border border-[#E3E3D9] bg-white" />
                        </div>

                        <div className="flex justify-end">
                            <div className="h-4 w-32 rounded-full bg-[#E8F0E9]" />
                        </div>

                        <div className="h-12 w-full rounded-xl bg-[#244638]/20" />
                    </div>

                    <div className="mt-8 flex justify-center gap-2">
                        <div className="h-4 w-32 rounded-full bg-[#E3E3D9]" />
                        <div className="h-4 w-24 rounded-full bg-[#E8F0E9]" />
                    </div>

                    <div className="mt-12 flex justify-center">
                        <div className="h-3 w-48 rounded-full bg-[#E3E3D9]" />
                    </div>
                </div>
            </section>
        </main>
    );
}