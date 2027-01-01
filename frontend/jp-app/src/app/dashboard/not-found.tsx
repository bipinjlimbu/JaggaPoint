import Link from "next/link";
import {
    LayoutDashboard,
    Map,
    ArrowLeft,
    Compass,
} from "lucide-react";

export default function NotFound() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F5F3EC] px-6 py-16">
            <div className="w-full max-w-lg text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center border border-[#DCE6DC] bg-[#E8F0E9] text-[#244638]">
                    <Map size={38} strokeWidth={1.5} />
                </div>

                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-[#B88755]">
                    Dashboard · Error 404
                </p>

                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#193629] sm:text-5xl">
                    Page not found<span className="text-[#B88755]">.</span>
                </h1>

                <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#78847C]">
                    We couldn&apos;t find the dashboard page you&apos;re looking
                    for. It may have been moved, removed, or the address
                    may be incorrect.
                </p>

                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href="/dashboard"
                        className="inline-flex items-center justify-center gap-2 bg-[#244638] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#193629]"
                    >
                        <LayoutDashboard size={17} />
                        Back to Dashboard
                    </Link>

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 border border-[#D8DED5] bg-white px-6 py-3.5 text-sm font-medium text-[#244638] transition-colors hover:border-[#B88755] hover:bg-[#F1E7D9]/40"
                    >
                        <ArrowLeft size={17} />
                        Back to Home
                    </Link>
                </div>

                <div className="mt-14 border-t border-[#E3E3D9] pt-6">
                    <div className="flex items-center justify-center gap-2 text-sm text-[#78847C]">
                        <Compass size={16} className="text-[#B88755]" />
                        Your next land opportunity is waiting.
                    </div>

                    <Link
                        href="/properties"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#244638] transition-colors hover:text-[#B88755]"
                    >
                        Explore land listings
                        <span aria-hidden="true">→</span>
                    </Link>

                    <p className="mt-5 text-xs font-medium tracking-wide text-[#94683D]">
                        JaggaPoint
                    </p>
                </div>
            </div>
        </main>
    );
}