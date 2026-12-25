"use client";

import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";

import { loginUser } from "@/services/authService";
import type { LoginPayload } from "@/types/auth";
import LoginSkeleton from "@/components/skeleton/auth/LoginSkeleton";
import { useToast } from "@/components/toast/ToastProvider";
import NavLogo from "@/images/NavLogo.png";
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
        <main className="relative overflow-hidden bg-[#F5F3EC] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full border border-[#E3E3D9] opacity-70" />
            <div className="pointer-events-none absolute -right-20 top-32 h-[300px] w-[300px] rounded-full border border-[#E3E3D9] opacity-70" />

            <div className="relative mx-auto max-w-7xl">
                <header className="mb-12 flex items-center justify-between border-b border-[#DCDDD1] pb-6 sm:mb-16">
                    <Link
                        href="/"
                        aria-label="JaggaPoint home"
                        className="inline-flex items-center"
                    >
                        <Image
                            src={NavLogo}
                            alt="JaggaPoint"
                            priority
                            className="h-auto w-[135px] object-contain sm:w-[155px]"
                        />
                    </Link>

                    <div className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#78847C] sm:flex">
                        <MapPin size={15} className="text-[#B88755]" />
                        Land opportunities across Nepal
                    </div>

                    <Link
                        href="/register"
                        className="text-sm font-semibold text-[#244638] transition hover:text-[#B88755]"
                    >
                        Create account
                        <ArrowUpRight size={15} className="ml-1 inline" />
                    </Link>
                </header>

                <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    <section className="lg:sticky lg:top-10">
                        <div className="inline-flex items-center gap-2 border-l-2 border-[#B88755] pl-3 text-xs font-bold uppercase tracking-[0.18em] text-[#568568]">
                            Welcome back
                        </div>

                        <h1 className="mt-7 max-w-xl text-4xl font-semibold leading-[1.15] tracking-tight text-[#193629] sm:text-5xl lg:text-[58px]">
                            Good to see
                            <br />
                            you
                            <span className="font-normal italic text-[#B88755]">
                                {" "}again.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-md text-base leading-8 text-[#78847C]">
                            Your next land opportunity could be just around
                            the corner. Sign in to continue exploring
                            properties and managing your JaggaPoint account.
                        </p>

                        <div className="mt-12 max-w-md border-t border-[#DCDDD1] pt-7">
                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F0E9] text-[#355D49]">
                                    <ShieldCheck size={19} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-[#244638]">
                                        Your land journey, all in one place.
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-[#78847C]">
                                        Access your saved properties, manage
                                        listings, and connect with buyers
                                        and sellers.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative mt-14 hidden max-w-md overflow-hidden rounded-2xl bg-[#244638] p-7 text-white sm:block">
                            <div className="absolute -right-8 -top-12 h-44 w-44 rounded-full border border-white/10" />
                            <div className="absolute -right-1 -top-5 h-32 w-32 rounded-full border border-white/10" />

                            <div className="relative">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#CBA477]">
                                    JaggaPoint
                                </p>

                                <p className="mt-4 max-w-xs text-xl font-medium leading-8">
                                    The right land can be the beginning of something great.
                                </p>

                                <div className="mt-6 flex items-center gap-2 text-xs text-[#D5E2D8]">
                                    <MapPin size={14} />
                                    Discover land across Nepal
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="min-w-0">
                        <div className="border border-[#E3E3D9] bg-white shadow-[0_12px_45px_rgba(25,54,41,0.045)]">
                            <div className="border-b border-[#EAEAE3] px-6 py-7 sm:px-9 sm:py-8">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#B88755]">
                                            Account access
                                        </p>

                                        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#193629] sm:text-3xl">
                                            Sign in to JaggaPoint
                                        </h2>

                                        <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                            Enter your credentials to continue.
                                        </p>
                                    </div>

                                    <div className="hidden h-12 w-12 items-center justify-center rounded-full bg-[#F1E7D9] text-[#94683D] sm:flex">
                                        <MapPin size={22} />
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 py-8 sm:px-9 sm:py-10">
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-7"
                                    noValidate
                                >
                                    <div>
                                        <div className="mb-6 flex items-center gap-3">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8F0E9] text-xs font-bold text-[#355D49]">
                                                01
                                            </span>

                                            <h3 className="text-sm font-bold text-[#244638]">
                                                Your credentials
                                            </h3>

                                            <div className="h-px flex-1 bg-[#EAEAE3]" />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="login_credential"
                                                className="mb-2 block text-xs font-bold uppercase tracking-[0.08em] text-[#52645A]"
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
                                                className="w-full rounded-lg border border-[#E3E3D9] bg-[#FCFCF9] px-4 py-3.5 text-sm text-[#244638] outline-none transition placeholder:text-[#A0A9A2] focus:border-[#568568] focus:bg-white focus:ring-2 focus:ring-[#E8F0E9]"
                                            />
                                        </div>

                                        <div className="mt-6">
                                            <div className="mb-2 flex items-center justify-between gap-3">
                                                <label
                                                    htmlFor="password"
                                                    className="block text-xs font-bold uppercase tracking-[0.08em] text-[#52645A]"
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
                                                    className="w-full rounded-lg border border-[#E3E3D9] bg-[#FCFCF9] px-4 py-3.5 pr-12 text-sm text-[#244638] outline-none transition placeholder:text-[#A0A9A2] focus:border-[#568568] focus:bg-white focus:ring-2 focus:ring-[#E8F0E9]"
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
                                    </div>

                                    <div className="border-t border-[#EAEAE3] pt-7">
                                        <div className="mb-5 flex items-center gap-3">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F1E7D9] text-xs font-bold text-[#94683D]">
                                                02
                                            </span>

                                            <h3 className="text-sm font-bold text-[#244638]">
                                                Secure access
                                            </h3>

                                            <div className="h-px flex-1 bg-[#EAEAE3]" />
                                        </div>

                                        <div className="flex items-start gap-3 rounded-lg bg-[#F5F3EC] p-4">
                                            <ShieldCheck
                                                size={19}
                                                className="mt-0.5 shrink-0 text-[#568568]"
                                            />

                                            <p className="text-xs leading-6 text-[#78847C]">
                                                Your account gives you access
                                                to saved properties, land
                                                listings, and connections
                                                across JaggaPoint.
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="group flex w-full items-center justify-between bg-[#244638] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-2 focus:ring-[#568568] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <span>
                                            {loading ? "Signing in..." : "Sign in to your account"}
                                        </span>

                                        <ArrowUpRight
                                            size={18}
                                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        />
                                    </button>
                                </form>

                                <div className="mt-8 border-t border-[#EAEAE3] pt-6">
                                    <p className="text-center text-xs font-bold uppercase tracking-[0.15em] text-[#A0A9A2]">
                                        New to JaggaPoint?
                                    </p>

                                    <p className="mt-3 text-center text-sm text-[#78847C]">
                                        Don't have an account?{" "}
                                        <Link
                                            href="/register"
                                            className="font-bold text-[#94683D] transition hover:text-[#244638]"
                                        >
                                            Create an account
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}