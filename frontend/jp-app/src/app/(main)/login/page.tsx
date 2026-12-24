"use client";

import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, MapPin, ShieldCheck, ArrowLeft } from "lucide-react";

import { loginUser } from "@/services/authService";
import type { LoginPayload } from "@/types/auth";
import LoginSkeleton from "@/components/skeleton/auth/LoginSkeleton";
import { useToast } from "@/components/toast/ToastProvider";
import FooterLogo from "@/images/FooterLogo.png";
import { getAuthStatus } from "@/lib/authStatus";

export default function LoginPage() {
    const router = useRouter();
    const { showToast } = useToast();

    const [isPageLoading, setIsPageLoading] = useState(true);
    const [formData, setFormData] = useState<LoginPayload>({
        login_credential: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        if (getAuthStatus()) {
            showToast(
                "You are already logged in, so you are not allowed to access this page.",
                "error"
            );

            router.replace("/");
            return;
        }

        setIsPageLoading(false);
    }, [router, showToast]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formData.login_credential.trim() || !formData.password) {
            showToast(
                "Please enter your username or email and password.",
                "error"
            );
            return;
        }

        setLoading(true);

        try {
            await loginUser({
                login_credential: formData.login_credential.trim(),
                password: formData.password,
            });

            window.dispatchEvent(new Event("auth-change"));

            showToast("You have signed in successfully.", "success");
            router.push("/");
        } catch (err: unknown) {
            const message =
                typeof err === "object" && err !== null && "error" in err
                    ? String(err.error)
                    : typeof err === "object" && err !== null && "detail" in err
                        ? String(err.detail)
                        : "Unable to log in. Please check your credentials and try again.";

            showToast(message, "error");
        } finally {
            setLoading(false);
        }
    };

    if (isPageLoading) {
        return <LoginSkeleton />;
    }

    return (
        <main className="min-h-screen bg-[#F5F3EC] lg:grid lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left Visual Section */}
            <section className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#193629] px-6 py-7 sm:px-10 sm:py-9 lg:min-h-screen lg:px-14 lg:py-12 xl:px-20">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=90')",
                    }}
                />

                <div className="absolute inset-0 bg-gradient-to-b from-[#193629]/85 via-[#193629]/45 to-[#193629]/95" />

                <div className="relative z-10 flex items-center justify-between gap-4">
                    <Link
                        href="/"
                        aria-label="JaggaPoint home"
                        className="inline-flex items-center"
                    >
                        <Image
                            src={FooterLogo}
                            alt="JaggaPoint"
                            priority
                            className="h-auto w-[155px] object-contain sm:w-[180px]"
                        />
                    </Link>

                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/20"
                    >
                        <ArrowLeft size={15} />
                        Back to home
                    </Link>
                </div>

                <div className="relative z-10 my-12 max-w-xl lg:my-auto lg:py-20">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#CBA477]/40 bg-[#193629]/50 px-4 py-2 text-xs font-semibold tracking-wide text-[#E8D2B4] backdrop-blur-sm">
                        <MapPin size={14} />
                        YOUR LAND JOURNEY STARTS HERE
                    </span>

                    <h1 className="mt-7 text-4xl leading-[1.15] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[68px]">
                        Find your place.
                        <br />
                        <span className="font-serif font-medium italic text-[#CBA477]">
                            Build your future.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-md text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
                        Discover land opportunities across Nepal.
                        Sign in to explore properties, connect with sellers,
                        and manage your land listings.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-5">
                        <div className="flex items-center gap-2.5 text-sm font-medium text-white/90">
                            <ShieldCheck size={19} className="text-[#CBA477]" />
                            Reviewed listings
                        </div>

                        <div className="flex items-center gap-2.5 text-sm font-medium text-white/90">
                            <MapPin size={18} className="text-[#CBA477]" />
                            Across Nepal
                        </div>
                    </div>
                </div>

                <div className="relative z-10 hidden border-t border-white/20 pt-6 lg:block">
                    <p className="text-xs tracking-wide text-white/60">
                        JAGGAPOINT
                        <span className="mx-2 text-[#CBA477]">/</span>
                        A better way to discover land.
                    </p>
                </div>
            </section>

            {/* Right Login Section */}
            <section className="flex min-h-[600px] items-center justify-center px-5 py-12 sm:px-10 lg:min-h-screen lg:px-12 xl:px-20">
                <div className="w-full max-w-[440px]">
                    <div className="mb-9">
                        <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F0E9]">
                            <MapPin size={25} className="text-[#244638]" />
                        </div>

                        <p className="text-xs font-bold tracking-[0.2em] text-[#B88755] uppercase">
                            Welcome back
                        </p>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#193629] sm:text-4xl">
                            Sign in to your account
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#78847C]">
                            Welcome back to JaggaPoint. Enter your details
                            to continue your land journey.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                        noValidate
                    >
                        <div>
                            <label
                                htmlFor="login_credential"
                                className="mb-2 block text-sm font-semibold text-[#34443B]"
                            >
                                Username or email
                            </label>

                            <input
                                id="login_credential"
                                name="login_credential"
                                type="text"
                                autoComplete="username"
                                value={formData.login_credential}
                                onChange={handleChange}
                                placeholder="Enter your username or email"
                                className="w-full rounded-xl border border-[#E3E3D9] bg-white px-4 py-3.5 text-sm text-[#244638] outline-none transition placeholder:text-[#A0A89F] hover:border-[#CBA477] focus:border-[#568568] focus:ring-4 focus:ring-[#E8F0E9]"
                            />
                        </div>

                        <div>
                            <div className="mb-2 flex items-center justify-between gap-3">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-semibold text-[#34443B]"
                                >
                                    Password
                                </label>

                                <Link
                                    href="/login/forgot-password"
                                    className="text-xs font-semibold text-[#94683D] transition hover:text-[#244638]"
                                >
                                    Forgot password?
                                </Link>
                            </div>

                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    className="w-full rounded-xl border border-[#E3E3D9] bg-white px-4 py-3.5 pr-12 text-sm text-[#244638] outline-none transition placeholder:text-[#A0A89F] hover:border-[#CBA477] focus:border-[#568568] focus:ring-4 focus:ring-[#E8F0E9]"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    className="absolute inset-y-0 right-4 flex items-center text-[#78847C] transition hover:text-[#244638]"
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#244638] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#193629] focus:outline-none focus:ring-4 focus:ring-[#E8F0E9] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Signing in..." : "Sign in"}
                        </button>
                    </form>

                    <div className="my-7 flex items-center gap-4">
                        <div className="h-px flex-1 bg-[#E3E3D9]" />
                        <span className="text-xs text-[#A0A89F]">
                            NEW TO JAGGAPOINT?
                        </span>
                        <div className="h-px flex-1 bg-[#E3E3D9]" />
                    </div>

                    <p className="text-center text-sm text-[#78847C]">
                        Don't have an account?{" "}
                        <Link
                            href="/register"
                            className="font-bold text-[#94683D] transition hover:text-[#244638]"
                        >
                            Create an account
                        </Link>
                    </p>

                    <div className="mt-9 flex items-start gap-3 rounded-xl border border-[#E3E3D9] bg-white/70 p-4">
                        <ShieldCheck
                            size={19}
                            className="mt-0.5 shrink-0 text-[#568568]"
                        />

                        <p className="text-xs leading-5 text-[#78847C]">
                            Your account helps you manage land listings,
                            save properties, and connect with buyers and
                            sellers across Nepal.
                        </p>
                    </div>

                    <p className="mt-8 text-center text-xs text-[#A0A89F]">
                        © 2026 JaggaPoint. All rights reserved.
                    </p>
                </div>
            </section>
        </main>
    );
}
