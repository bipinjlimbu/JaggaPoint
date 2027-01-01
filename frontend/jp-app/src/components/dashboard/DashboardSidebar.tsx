"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    Map,
    Clock,
    ChartNoAxesCombined,
    AlertTriangle,
    Bookmark,
    UserRound,
    Compass,
    Plus,
    X,
    ChevronLeft,
    ChevronRight,
    LogOut,
    Settings,
} from "lucide-react";

import type {
    DashboardRole,
    DashboardNavItem,
} from "@/types/dashboard";

interface DashboardSidebarProps {
    role: DashboardRole;
    isOpen: boolean;
    onClose: () => void;
}

const iconMap = {
    "layout-dashboard": LayoutDashboard,
    users: Users,
    map: Map,
    clock: Clock,
    "chart-no-axes-combined": ChartNoAxesCombined,
    "alert-triangle": AlertTriangle,
    bookmark: Bookmark,
    "user-round": UserRound,
    compass: Compass,
    plus: Plus,
    settings: Settings,
};

const navigation: Record<DashboardRole, DashboardNavItem[]> = {
    ADMIN: [
        {
            label: "Overview",
            href: "/dashboard/admin",
            icon: "layout-dashboard",
        },
        {
            label: "User Management",
            href: "/dashboard/admin/users",
            icon: "users",
        },
        {
            label: "Land Listings",
            href: "/dashboard/admin/properties",
            icon: "map",
        },
        {
            label: "Pending Listings",
            href: "/dashboard/admin/pending-properties",
            icon: "clock",
        },
        {
            label: "Reported Listings",
            href: "/dashboard/admin/reported-properties",
            icon: "alert-triangle",
        },
        {
            label: "Reports & Analytics",
            href: "/dashboard/admin/reports",
            icon: "chart-no-axes-combined",
        },
    ],
    USER: [
        {
            label: "Overview",
            href: "/dashboard",
            icon: "layout-dashboard",
        },
        {
            label: "My Listings",
            href: "/dashboard/my-properties",
            icon: "map",
        },
        {
            label: "Saved Properties",
            href: "/dashboard/saved-properties",
            icon: "bookmark",
        },
        {
            label: "Profile Settings",
            href: "/dashboard/profile",
            icon: "user-round",
        },
    ],
};

export default function DashboardSidebar({
    role,
    isOpen,
    onClose,
}: DashboardSidebarProps) {
    const pathname = usePathname();

    const isAdmin = role === "ADMIN";

    return (
        <>
            {isOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-[#193629]/45 backdrop-blur-[2px] md:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#E3E3D9] bg-[#F5F3EC] transition-transform duration-300 md:translate-x-0 ${isOpen
                    ? "translate-x-0"
                    : "-translate-x-full"
                    }`}
            >
                <div className="flex h-[76px] items-center justify-between border-b border-[#E3E3D9] px-6">
                    <Link
                        href="/"
                        onClick={onClose}
                        className="flex items-center gap-3"
                    >
                        <div className="flex h-10 w-10 items-center justify-center bg-[#244638] text-[#F1E7D9]">
                            <Compass size={23} strokeWidth={1.7} />
                        </div>

                        <div>
                            <p className="text-xl font-semibold tracking-tight text-[#193629]">
                                Jagga<span className="text-[#B88755]">Point</span>
                            </p>
                            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#78847C]">
                                Land marketplace
                            </p>
                        </div>
                    </Link>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close sidebar"
                        className="rounded-md p-2 text-[#568568] hover:bg-[#E8F0E9] md:hidden"
                    >
                        <X size={19} />
                    </button>
                </div>

                <div className="px-5 pb-5 pt-7">
                    <div className="flex items-center gap-3 border border-[#E3E3D9] bg-white px-3 py-3">
                        <div className="flex h-9 w-9 items-center justify-center bg-[#E8F0E9] text-[#244638]">
                            {isAdmin ? (
                                <Settings size={18} />
                            ) : (
                                <UserRound size={18} />
                            )}
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#193629]">
                                {isAdmin ? "Administrator" : "My Account"}
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#78847C]">
                                {isAdmin
                                    ? "Platform management"
                                    : "Buyer & seller account"}
                            </p>
                        </div>

                        <span className="ml-auto h-2 w-2 rounded-full bg-[#568568]" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto px-4">
                    <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#94683D]">
                        Workspace
                    </p>

                    <nav className="space-y-1">
                        {navigation[role].map((item) => {
                            const Icon =
                                iconMap[
                                item.icon as keyof typeof iconMap
                                ];

                            const isActive =
                                pathname === item.href ||
                                (item.href !== "/dashboard" &&
                                    item.href !== "/dashboard/admin" &&
                                    pathname.startsWith(
                                        `${item.href}/`
                                    ));

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={onClose}
                                    className={`group flex items-center gap-3 border-l-[3px] px-3 py-3 text-[13px] transition-colors ${isActive
                                        ? "border-[#B88755] bg-[#E8F0E9] font-semibold text-[#244638]"
                                        : "border-transparent text-[#64746A] hover:bg-[#E8F0E9]/70 hover:text-[#193629]"
                                        }`}
                                >
                                    <Icon
                                        size={18}
                                        strokeWidth={
                                            isActive ? 2.2 : 1.7
                                        }
                                    />

                                    <span>{item.label}</span>

                                    {isActive && (
                                        <ChevronRight
                                            size={15}
                                            className="ml-auto text-[#B88755]"
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="border-t border-[#E3E3D9] p-4">
                    <Link
                        href="/properties"
                        onClick={onClose}
                        className="group flex items-center justify-between bg-[#244638] px-4 py-3.5 text-white transition-colors hover:bg-[#193629]"
                    >
                        <div className="flex items-center gap-3">
                            <Compass size={18} />
                            <span className="text-xs font-medium">
                                Explore land
                            </span>
                        </div>

                        <ChevronRight
                            size={16}
                            className="text-[#CBA477] transition-transform group-hover:translate-x-1"
                        />
                    </Link>

                    <div className="mt-4 flex items-center justify-between px-2">
                        <p className="text-[10px] text-[#78847C]">
                            © {new Date().getFullYear()} JaggaPoint
                        </p>
                        <span className="text-[9px] uppercase tracking-wider text-[#B88755]">
                            Nepal
                        </span>
                    </div>
                </div>
            </aside>
        </>
    );
}