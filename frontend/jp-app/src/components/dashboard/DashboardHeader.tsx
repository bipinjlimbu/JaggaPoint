"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Menu,
    Bell,
    ChevronDown,
    UserRound,
    Settings,
    LogOut,
    Compass,
} from "lucide-react";

import type { AuthUser } from "@/types/auth";
import { logoutUser } from "@/services/authService";

interface DashboardHeaderProps {
    user: AuthUser;
    onMenuClick: () => void;
}

export default function DashboardHeader({
    user,
    onMenuClick,
}: DashboardHeaderProps) {
    const router = useRouter();

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const isAdmin = user.is_superuser === true;

    const displayName =
        `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim() ||
        user.username ||
        "User";

    const initials = displayName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("");

    async function handleLogout() {
        if (isLoggingOut) return;

        setIsLoggingOut(true);

        try {
            await logoutUser();
            router.replace("/login");
            router.refresh();
        } catch {
            setIsLoggingOut(false);
        }
    }

    return (
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E3E3D9] bg-[#F5F3EC]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-4">
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open navigation"
                    className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E3E3D9] bg-white text-[#244638] transition-colors hover:bg-[#E8F0E9] md:hidden"
                >
                    <Menu size={20} />
                </button>

                <div className="min-w-0">
                    <p className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B88755] sm:block">
                        JaggaPoint workspace
                    </p>

                    <h1 className="truncate text-base font-semibold text-[#193629] sm:mt-1 sm:text-lg">
                        {isAdmin
                            ? "Administration"
                            : "My Dashboard"}
                    </h1>
                </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
                <Link
                    href="/properties"
                    className="hidden items-center gap-2 text-xs font-medium text-[#568568] transition-colors hover:text-[#193629] sm:flex"
                >
                    <Compass size={16} />
                    Explore land
                </Link>

                <div className="hidden h-8 w-px bg-[#E3E3D9] sm:block" />

                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative flex h-10 w-10 items-center justify-center text-[#568568] transition-colors hover:bg-[#E8F0E9] hover:text-[#193629]"
                >
                    <Bell size={19} strokeWidth={1.7} />
                </button>

                <div className="relative">
                    <button
                        type="button"
                        onClick={() =>
                            setIsDropdownOpen((previous) => !previous)
                        }
                        aria-expanded={isDropdownOpen}
                        className="flex items-center gap-2.5 border border-[#E3E3D9] bg-white px-2 py-1.5 transition-colors hover:border-[#CBA477] sm:px-3"
                    >
                        <div className="flex h-8 w-8 items-center justify-center bg-[#244638] text-xs font-semibold text-white">
                            {initials || <UserRound size={17} />}
                        </div>

                        <div className="hidden min-w-0 text-left sm:block">
                            <p className="max-w-[130px] truncate text-xs font-semibold text-[#193629]">
                                {displayName}
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#78847C]">
                                {isAdmin ? "Administrator" : "Account"}
                            </p>
                        </div>

                        <ChevronDown
                            size={15}
                            className={`hidden text-[#78847C] transition-transform sm:block ${isDropdownOpen ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                    {isDropdownOpen && (
                        <>
                            <button
                                type="button"
                                aria-label="Close account menu"
                                onClick={() =>
                                    setIsDropdownOpen(false)
                                }
                                className="fixed inset-0 z-40 cursor-default"
                            />

                            <div className="absolute right-0 top-full z-50 mt-2 w-56 border border-[#E3E3D9] bg-white p-2 shadow-xl shadow-[#193629]/10">
                                <div className="border-b border-[#E3E3D9] px-3 py-3">
                                    <p className="truncate text-sm font-semibold text-[#193629]">
                                        {displayName}
                                    </p>
                                    <p className="mt-1 truncate text-xs text-[#78847C]">
                                        {user.email}
                                    </p>
                                </div>

                                <Link
                                    href={
                                        isAdmin
                                            ? "/dashboard/admin"
                                            : "/dashboard/profile"
                                    }
                                    onClick={() =>
                                        setIsDropdownOpen(false)
                                    }
                                    className="mt-2 flex items-center gap-3 px-3 py-2.5 text-xs text-[#568568] transition-colors hover:bg-[#E8F0E9] hover:text-[#193629]"
                                >
                                    <UserRound size={16} />
                                    My account
                                </Link>

                                <button
                                    type="button"
                                    disabled={isLoggingOut}
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-xs text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                                >
                                    <LogOut size={16} />
                                    {isLoggingOut
                                        ? "Signing out..."
                                        : "Sign out"}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}