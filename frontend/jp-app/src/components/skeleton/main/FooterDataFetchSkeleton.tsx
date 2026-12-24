export default function FooterDataFetchSkeleton() {
    return (
        <div className="mt-6 animate-pulse">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="h-10 w-10 shrink-0 rounded-full bg-white/15" />

                <div className="min-w-0 flex-1 space-y-2">
                    <div className="h-3 w-20 rounded-full bg-white/15" />
                    <div className="h-3 w-32 max-w-full rounded-full bg-white/15" />
                </div>
            </div>

            <div className="mt-6 space-y-4">
                <div className="h-3 w-24 rounded-full bg-white/15" />
                <div className="h-3 w-28 rounded-full bg-white/15" />
                <div className="h-3 w-20 rounded-full bg-white/15" />
            </div>
        </div>
    );
}
