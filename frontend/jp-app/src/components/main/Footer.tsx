"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import type { AuthUser } from "@/types/auth";

import { getProfile } from "@/services/profileService";
import { getAuthStatus } from "@/lib/authStatus";

import FooterDataFetchSkeleton from "@/components/skeleton/main/FooterDataFetchSkeleton";

import FooterLogo from "@/images/FooterLogo.png";

const footerLinks = {
    Marketplace: [
        { label: "Explore land", href: "/properties" },
        { label: "Sell your land", href: "/sell" },
        { label: "How it works", href: "/about" },
    ],
    Discover: [
        { label: "About us", href: "/about" },
        { label: "Contact us", href: "/contact" },
        { label: "Help center", href: "/help" },
    ],
};

export default function Footer() {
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
                const response = await getProfile();

                if (active && currentRequestId === requestId) {
                    setUser(response.user);
                }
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

    const accountLinks = user
        ? [
            { label: "My profile", href: "/profile" },
            { label: "Dashboard", href: "/dashboard" },
        ]
        : [
            { label: "Log in", href: "/login" },
            { label: "Create account", href: "/register" },
            { label: "Help center", href: "/help" },
        ];

    return (
        <footer className="bg-[#193629] text-white">
            <div className="mx-auto max-w-[1600px] px-5 pt-14 pb-7 sm:px-8 lg:px-12">
                <div className="grid gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-12">
                    {/* Brand */}
                    <div className="max-w-sm">
                        <Link
                            href="/"
                            aria-label="JaggaPoint home"
                            className="inline-flex items-center"
                        >
                            <Image
                                src={FooterLogo}
                                alt="JaggaPoint"
                                priority
                                className="h-auto w-[190px] object-contain"
                            />
                        </Link>

                        <p className="mt-5 text-sm leading-7 text-[#E8F0E9]/75">
                            Discover the right land for your future.
                            JaggaPoint connects land buyers and sellers
                            through a simple, transparent, and trusted
                            marketplace across Nepal.
                        </p>

                        <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#CBA477]/30 bg-white/5 px-4 py-2.5">
                            <MapPin size={15} className="text-[#CBA477]" />
                            <span className="text-xs font-medium text-[#E8F0E9]/80">
                                Your land, your next chapter
                            </span>
                        </div>
                    </div>

                    {/* Marketplace and Discover */}
                    {Object.entries(footerLinks).map(([heading, items]) => (
                        <div key={heading}>
                            <h2 className="text-sm font-bold tracking-wide text-[#CBA477]">
                                {heading}
                            </h2>

                            <ul className="mt-6 space-y-4">
                                {items.map((item) => (
                                    <li key={item.label}>
                                        <Link
                                            href={item.href}
                                            className="inline-flex items-center gap-1 text-sm text-[#E8F0E9]/70 transition-colors hover:text-[#CBA477]"
                                        >
                                            {item.label}
                                            <ArrowUpRight
                                                size={13}
                                                className="opacity-0 transition-opacity group-hover:opacity-100"
                                            />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Dynamic Account section */}
                    <div>
                        <h2 className="text-sm font-bold tracking-wide text-[#CBA477]">
                            Account
                        </h2>

                        {isCheckingAuth ? (
                            <FooterDataFetchSkeleton />
                        ) : (
                            <>
                                {user && (
                                    <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                                        {user.profile_picture ? (
                                            <img
                                                src={
                                                    user.profile_picture.startsWith(
                                                        "http://"
                                                    ) ||
                                                        user.profile_picture.startsWith(
                                                            "https://"
                                                        )
                                                        ? user.profile_picture
                                                        : `${API_URL ?? ""}${user.profile_picture.startsWith(
                                                            "/"
                                                        )
                                                            ? ""
                                                            : "/"
                                                        }${user.profile_picture}`
                                                }
                                                alt=""
                                                className="h-10 w-10 rounded-full border border-white/20 object-cover"
                                            />
                                        ) : (
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F0E9] text-sm font-bold uppercase text-[#244638]">
                                                {user.username.charAt(0) || "U"}
                                            </span>
                                        )}

                                        <div className="min-w-0">
                                            <p className="text-xs text-[#E8F0E9]/55">
                                                Signed in as
                                            </p>
                                            <p className="truncate text-sm font-semibold text-white">
                                                {user.username}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <ul className="mt-6 space-y-4">
                                    {accountLinks.map((item) => (
                                        <li key={item.label}>
                                            <Link
                                                href={item.href}
                                                className="text-sm text-[#E8F0E9]/70 transition-colors hover:text-[#CBA477]"
                                            >
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>
                </div>

                {/* Bottom section */}
                <div className="flex flex-col gap-4 pt-7 text-xs text-[#E8F0E9]/55 sm:flex-row sm:items-center sm:justify-between">
                    <p>© 2026 JaggaPoint. All rights reserved.</p>

                    <div className="flex flex-wrap gap-6">
                        <Link
                            href="/privacy"
                            className="transition-colors hover:text-[#CBA477]"
                        >
                            Privacy policy
                        </Link>

                        <Link
                            href="/terms"
                            className="transition-colors hover:text-[#CBA477]"
                        >
                            Terms of use
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}