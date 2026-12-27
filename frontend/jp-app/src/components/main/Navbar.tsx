"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import type { AuthUser } from "@/types/auth";

import { getProfile } from "@/services/profileService";
import { getAuthStatus } from "@/lib/authStatus";

import NavbarDataFetchSkeleton from "@/components/skeleton/main/NavbarDataFetchSkeleton";
import LogoutButton from "@/components/main/LogoutButton";

import NavLogo from "@/images/NavLogo.png";

const links = [
    { label: "Home", href: "/" },
    { label: "Explore Lands", href: "/properties" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const pathname = usePathname();

    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    useEffect(() => {
        let active = true;
        let requestId = 0;

        async function syncUser() {
            if (!getAuthStatus()) {
                requestId++;

                setUser(null);
                setIsCheckingAuth(false);

                return;
            }

            const currentRequestId = ++requestId;

            try {
                const profileResult = await getProfile();

                if (!active || currentRequestId !== requestId) {
                    return;
                }

                setUser(profileResult.user);
            } catch {
                if (active && currentRequestId === requestId) {
                    setUser(null);
                }
            } finally {
                if (active && currentRequestId === requestId) {
                    setIsCheckingAuth(false);
                }
            }
        }

        function handleAuthChange(event: Event) {
            const customEvent = event as CustomEvent<{
                authenticated?: boolean;
            }>;

            if (customEvent.detail?.authenticated === false) {
                requestId++;

                setUser(null);
                setIsCheckingAuth(false);

                return;
            }

            if (
                customEvent.detail?.authenticated === true ||
                getAuthStatus()
            ) {
                setIsCheckingAuth(true);
                void syncUser();
            } else {
                requestId++;

                setUser(null);
                setIsCheckingAuth(false);
            }
        }

        function handleStorageChange() {
            setIsCheckingAuth(true);
            void syncUser();
        }

        void syncUser();

        window.addEventListener("auth-change", handleAuthChange);
        window.addEventListener("storage", handleStorageChange);

        return () => {
            active = false;
            requestId++;

            window.removeEventListener("auth-change", handleAuthChange);
            window.removeEventListener("storage", handleStorageChange);
        };
    }, []);

    const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "");

    const username = user?.username ?? "";

    function closeMenu() {
        setMenuOpen(false);
    }

    function isActiveLink(href: string) {
        if (href === "/") {
            return pathname === "/";
        }

        return pathname === href || pathname.startsWith(`${href}/`);
    }

    return (
        <header className="sticky top-0 z-50 border-b border-[#E3E3D9] bg-[#F5F3EC]/95 backdrop-blur-xl">
            <div className="mx-auto flex min-h-[86px] max-w-[1600px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
                <Link
                    href="/"
                    aria-label="JaggaPoint home"
                    className="flex shrink-0 items-center"
                >
                    <Image
                        src={NavLogo}
                        alt="JaggaPoint"
                        priority
                        className="h-auto w-[190px] object-contain sm:w-[225px] lg:w-[260px]"
                    />
                </Link>

                <nav className="hidden items-center gap-6 xl:flex">
                    {links.map((link) => {
                        const active = isActiveLink(link.href);

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={active ? "page" : undefined}
                                className={`relative py-2 text-[15px] transition-colors hover:text-[#568568] ${active
                                        ? "font-semibold text-[#193629] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[3px] after:rounded-full after:bg-[#244638]"
                                        : "font-medium text-[#34443B]"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="hidden items-center gap-3 md:flex">
                    {isCheckingAuth ? (
                        <NavbarDataFetchSkeleton />
                    ) : user ? (
                        <div className="flex items-center gap-2">
                            <Link
                                href="/profile"
                                aria-label={`View ${username}'s profile`}
                                className="flex items-center gap-2.5 rounded-xl border border-transparent px-3 py-2 transition hover:border-[#E3E3D9] hover:bg-white"
                            >
                                {user.profile_picture ? (
                                    <img
                                        src={`${API_URL}${user.profile_picture}`}
                                        alt=""
                                        className="h-10 w-10 rounded-full border border-[#E3E3D9] object-cover"
                                    />
                                ) : (
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F0E9] text-sm font-bold uppercase text-[#244638]">
                                        {username.charAt(0) || "U"}
                                    </span>
                                )}

                                <span className="max-w-32 truncate text-sm font-semibold text-[#193629]">
                                    {username}
                                </span>
                            </Link>

                            <LogoutButton className="shrink-0" />
                        </div>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="rounded-full border border-[#244638] px-6 py-3 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9]"
                            >
                                Sign In
                            </Link>

                            <Link
                                href="/register"
                                className="rounded-full bg-[#244638] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#193629]"
                            >
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>

                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={
                        menuOpen
                            ? "Close navigation menu"
                            : "Open navigation menu"
                    }
                    aria-expanded={menuOpen}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E3E3D9] text-[#244638] transition hover:bg-[#E8F0E9] md:hidden"
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {menuOpen && (
                <div className="border-t border-[#E3E3D9] bg-[#F5F3EC] px-5 py-5 shadow-lg md:hidden">
                    <nav className="mx-auto flex max-w-7xl flex-col gap-1">
                        {links.map((link) => {
                            const active = isActiveLink(link.href);

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={closeMenu}
                                    aria-current={active ? "page" : undefined}
                                    className={`rounded-xl px-4 py-3 text-sm transition ${active
                                            ? "bg-[#E8F0E9] font-semibold text-[#244638]"
                                            : "font-medium text-[#34443B] hover:bg-[#E8F0E9] hover:text-[#244638]"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}

                        {isCheckingAuth ? (
                            <NavbarDataFetchSkeleton mobile />
                        ) : user ? (
                            <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#E3E3D9] bg-white px-3 py-3">
                                <Link
                                    href="/profile"
                                    onClick={closeMenu}
                                    className="flex min-w-0 flex-1 items-center gap-3"
                                >
                                    {user.profile_picture ? (
                                        <img
                                            src={`${API_URL}${user.profile_picture}`}
                                            alt=""
                                            className="h-10 w-10 shrink-0 rounded-full border border-[#E3E3D9] object-cover"
                                        />
                                    ) : (
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F0E9] text-sm font-bold uppercase text-[#244638]">
                                            {username.charAt(0) || "U"}
                                        </span>
                                    )}

                                    <span className="min-w-0">
                                        <span className="block text-xs text-[#78847C]">
                                            Signed in as
                                        </span>

                                        <span className="block truncate text-sm font-semibold text-[#244638]">
                                            {username}
                                        </span>
                                    </span>
                                </Link>

                                <LogoutButton className="shrink-0" />
                            </div>
                        ) : (
                            <div className="mt-3 grid grid-cols-2 gap-3">
                                <Link
                                    href="/login"
                                    onClick={closeMenu}
                                    className="rounded-full border border-[#244638] px-4 py-3 text-center text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9]"
                                >
                                    Sign In
                                </Link>

                                <Link
                                    href="/register"
                                    onClick={closeMenu}
                                    className="rounded-full bg-[#244638] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#193629]"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
