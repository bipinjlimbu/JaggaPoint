interface NavbarDataFetchSkeletonProps {
    mobile?: boolean;
}

export default function NavbarDataFetchSkeleton({
    mobile = false,
}: NavbarDataFetchSkeletonProps) {
    if (mobile) {
        return (
            <div className="mt-3 animate-pulse">
                <div className="flex items-center gap-3 rounded-xl px-3 py-2">
                    <div className="h-10 w-10 shrink-0 rounded-full bg-[#E3E3D9]" />

                    <div className="flex-1 space-y-2">
                        <div className="h-3 w-20 rounded bg-[#E3E3D9]" />
                        <div className="h-3 w-32 rounded bg-[#E3E3D9]" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-3 animate-pulse">
            <div className="h-10 w-10 rounded-full bg-[#E3E3D9]" />

            <div className="h-9 w-24 rounded-xl bg-[#E3E3D9]" />

            <div className="h-10 w-24 rounded-xl bg-[#E3E3D9]" />
        </div>
    );
}
