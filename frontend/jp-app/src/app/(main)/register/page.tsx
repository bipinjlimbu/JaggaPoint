"use client";

import {
    useState,
    useEffect,
    type ChangeEvent,
    type FormEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";
import { registerUser } from "@/services/authService";
import RegisterSkeleton from "@/components/skeleton/auth/RegisterSkeleton";
import { useToast } from "@/components/toast/ToastProvider";
import type { RegisterPayload, RegisterErrors } from "@/types/auth";
import NavLogo from "@/images/NavLogo.png";
import { getAuthStatus } from "@/lib/authStatus";

const initialForm: RegisterPayload = {
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: "",
    phone: "",
    profile_picture: null,
};

export default function RegisterPage() {
    const router = useRouter();
    const { showToast } = useToast();

    const [pageReady, setPageReady] = useState(false);
    const [form, setForm] = useState<RegisterPayload>({ ...initialForm });
    const [errors, setErrors] = useState<RegisterErrors>({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        if (getAuthStatus()) {
            showToast(
                "You are already logged in, so you are not allowed to access this page.",
                "error"
            );

            router.replace("/");
            return;
        }

        setPageReady(true);
    }, [router, showToast]);

    const inputClass =
        "w-full rounded-lg border border-[#E3E3D9] bg-[#FCFCF9] px-4 py-3.5 text-sm text-[#244638] outline-none transition placeholder:text-[#A0A9A2] focus:border-[#568568] focus:bg-white focus:ring-2 focus:ring-[#E8F0E9]";

    const labelClass =
        "mb-2 block text-xs font-bold uppercase tracking-[0.08em] text-[#52645A]";

    const handleChange = (
        event: ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: undefined,
        }));
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] ?? null;

        setForm((previous) => ({
            ...previous,
            profile_picture: file,
        }));

        setErrors((previous) => ({
            ...previous,
            profile_picture: undefined,
        }));
    };

    const fieldError = (field: string) => {
        const error = errors[field];

        if (!error) return null;

        const message = Array.isArray(error) ? error.join(" ") : error;

        return (
            <p className="mt-1.5 text-xs text-red-600" role="alert">
                {message}
            </p>
        );
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setErrors({});
        setLoading(true);

        try {
            const response = await registerUser(form);

            const successMessage =
                response.message ||
                "Your account has been created successfully.";

            showToast(successMessage, "success");

            setForm({ ...initialForm });

            window.setTimeout(() => {
                router.push("/login");
            }, 1500);
        } catch (error: unknown) {
            const response =
                error && typeof error === "object"
                    ? (error as Record<string, unknown>)
                    : {};

            const backendErrors: RegisterErrors = {};
            const reservedKeys = [
                "status",
                "detail",
                "message",
                "error",
                "non_field_errors",
            ];

            Object.entries(response).forEach(([key, value]) => {
                if (reservedKeys.includes(key)) return;

                if (typeof value === "string") {
                    backendErrors[key] = value;
                } else if (
                    Array.isArray(value) &&
                    value.every((item) => typeof item === "string")
                ) {
                    backendErrors[key] = value;
                }
            });

            setErrors(backendErrors);

            const nonFieldErrors = response.non_field_errors;
            let globalError = "";

            if (Array.isArray(nonFieldErrors)) {
                globalError = nonFieldErrors.join(" ");
            } else if (typeof nonFieldErrors === "string") {
                globalError = nonFieldErrors;
            } else if (typeof response.detail === "string") {
                globalError = response.detail;
            } else if (typeof response.message === "string") {
                globalError = response.message;
            } else if (typeof response.error === "string") {
                globalError = response.error;
            }

            if (globalError) {
                showToast(globalError, "error");
            } else if (Object.keys(backendErrors).length === 0) {
                showToast(
                    "Unable to create your account. Please try again.",
                    "error"
                );
            }
        } finally {
            setLoading(false);
        }
    };

    if (!pageReady) {
        return <RegisterSkeleton />;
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
                        href="/login"
                        className="text-sm font-semibold text-[#244638] transition hover:text-[#B88755]"
                    >
                        Sign in
                        <ArrowUpRight size={15} className="ml-1 inline" />
                    </Link>
                </header>

                <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    <section className="lg:sticky lg:top-10">
                        <div className="inline-flex items-center gap-2 border-l-2 border-[#B88755] pl-3 text-xs font-bold uppercase tracking-[0.18em] text-[#568568]">
                            Create your account
                        </div>

                        <h1 className="mt-7 max-w-xl text-4xl font-semibold leading-[1.15] tracking-tight text-[#193629] sm:text-5xl lg:text-[58px]">
                            Your next
                            <br />
                            opportunity
                            <br />
                            <span className="font-normal italic text-[#B88755]">
                                starts here.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-md text-base leading-8 text-[#78847C]">
                            Join JaggaPoint and explore land opportunities
                            across Nepal. Discover properties, connect with
                            sellers, and take the next step towards your
                            future.
                        </p>

                        <div className="mt-12 max-w-md border-t border-[#DCDDD1] pt-7">
                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F0E9] text-[#355D49]">
                                    <ShieldCheck size={19} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-[#244638]">
                                        One account. More possibilities.
                                    </p>
                                    <p className="mt-1 text-sm leading-6 text-[#78847C]">
                                        Explore land listings, save your
                                        favourites, and connect directly
                                        with sellers.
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
                                    Find the right place to build what comes next.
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
                                            Registration
                                        </p>

                                        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#193629] sm:text-3xl">
                                            Create your account
                                        </h2>

                                        <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                            Fill in your details to get started.
                                        </p>
                                    </div>

                                    <div className="hidden h-12 w-12 items-center justify-center rounded-full bg-[#F1E7D9] text-[#94683D] sm:flex">
                                        <MapPin size={22} />
                                    </div>
                                </div>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                className="px-6 py-8 sm:px-9 sm:py-9"
                                noValidate
                            >
                                <div>
                                    <div className="mb-6 flex items-center gap-3">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8F0E9] text-xs font-bold text-[#355D49]">
                                            01
                                        </span>

                                        <h3 className="text-sm font-bold text-[#244638]">
                                            Personal information
                                        </h3>

                                        <div className="h-px flex-1 bg-[#EAEAE3]" />
                                    </div>

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div>
                                            <label
                                                htmlFor="first_name"
                                                className={labelClass}
                                            >
                                                First name
                                            </label>

                                            <input
                                                id="first_name"
                                                name="first_name"
                                                type="text"
                                                autoComplete="given-name"
                                                value={form.first_name}
                                                onChange={handleChange}
                                                className={inputClass}
                                                placeholder="First name"
                                            />

                                            {fieldError("first_name")}
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="last_name"
                                                className={labelClass}
                                            >
                                                Last name
                                            </label>

                                            <input
                                                id="last_name"
                                                name="last_name"
                                                type="text"
                                                autoComplete="family-name"
                                                value={form.last_name}
                                                onChange={handleChange}
                                                className={inputClass}
                                                placeholder="Last name"
                                            />

                                            {fieldError("last_name")}
                                        </div>
                                    </div>

                                    <div className="mt-5">
                                        <label
                                            htmlFor="username"
                                            className={labelClass}
                                        >
                                            Username
                                        </label>

                                        <input
                                            id="username"
                                            name="username"
                                            type="text"
                                            autoComplete="username"
                                            value={form.username}
                                            onChange={handleChange}
                                            className={inputClass}
                                            placeholder="Choose a username"
                                        />

                                        {fieldError("username")}
                                    </div>
                                </div>

                                <div className="mt-9 border-t border-[#EAEAE3] pt-8">
                                    <div className="mb-6 flex items-center gap-3">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F1E7D9] text-xs font-bold text-[#94683D]">
                                            02
                                        </span>

                                        <h3 className="text-sm font-bold text-[#244638]">
                                            Contact details
                                        </h3>

                                        <div className="h-px flex-1 bg-[#EAEAE3]" />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="email"
                                            className={labelClass}
                                        >
                                            Email address
                                        </label>

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            className={inputClass}
                                            placeholder="you@example.com"
                                        />

                                        {fieldError("email")}
                                    </div>

                                    <div className="mt-5">
                                        <label
                                            htmlFor="phone"
                                            className={labelClass}
                                        >
                                            Phone number
                                        </label>

                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            autoComplete="tel"
                                            value={form.phone ?? ""}
                                            onChange={handleChange}
                                            className={inputClass}
                                            placeholder="Enter your phone number"
                                        />

                                        {fieldError("phone")}
                                    </div>

                                    <div className="mt-5">
                                        <label
                                            htmlFor="profile_picture"
                                            className={labelClass}
                                        >
                                            Profile picture{" "}
                                            <span className="font-normal normal-case tracking-normal text-[#A0A9A2]">
                                                (optional)
                                            </span>
                                        </label>

                                        <input
                                            id="profile_picture"
                                            name="profile_picture"
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="block w-full rounded-lg border border-[#E3E3D9] bg-[#FCFCF9] text-sm text-[#78847C] file:mr-4 file:border-0 file:bg-[#E8F0E9] file:px-4 file:py-3.5 file:font-semibold file:text-[#244638] hover:file:bg-[#DCE9DE]"
                                        />

                                        {form.profile_picture && (
                                            <p className="mt-2 text-xs text-[#78847C]">
                                                Selected: {form.profile_picture.name}
                                            </p>
                                        )}

                                        {fieldError("profile_picture")}
                                    </div>
                                </div>

                                <div className="mt-9 border-t border-[#EAEAE3] pt-8">
                                    <div className="mb-6 flex items-center gap-3">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8F0E9] text-xs font-bold text-[#355D49]">
                                            03
                                        </span>

                                        <h3 className="text-sm font-bold text-[#244638]">
                                            Account security
                                        </h3>

                                        <div className="h-px flex-1 bg-[#EAEAE3]" />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="password"
                                            className={labelClass}
                                        >
                                            Password
                                        </label>

                                        <div className="relative">
                                            <input
                                                id="password"
                                                name="password"
                                                type={showPassword ? "text" : "password"}
                                                autoComplete="new-password"
                                                value={form.password}
                                                onChange={handleChange}
                                                className={`${inputClass} pr-20`}
                                                placeholder="Create a password"
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPassword((previous) => !previous)
                                                }
                                                aria-label={
                                                    showPassword
                                                        ? "Hide password"
                                                        : "Show password"
                                                }
                                                className="absolute inset-y-0 right-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#568568] transition hover:text-[#244638]"
                                            >
                                                {showPassword ? (
                                                    <EyeOff size={16} />
                                                ) : (
                                                    <Eye size={16} />
                                                )}
                                                {showPassword ? "Hide" : "Show"}
                                            </button>
                                        </div>

                                        {fieldError("password")}
                                    </div>

                                    <div className="mt-5">
                                        <label
                                            htmlFor="confirm_password"
                                            className={labelClass}
                                        >
                                            Confirm password
                                        </label>

                                        <div className="relative">
                                            <input
                                                id="confirm_password"
                                                name="confirm_password"
                                                type={
                                                    showConfirmPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                autoComplete="new-password"
                                                value={form.confirm_password}
                                                onChange={handleChange}
                                                className={`${inputClass} pr-20`}
                                                placeholder="Enter your password again"
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowConfirmPassword(
                                                        (previous) => !previous
                                                    )
                                                }
                                                aria-label={
                                                    showConfirmPassword
                                                        ? "Hide confirm password"
                                                        : "Show confirm password"
                                                }
                                                className="absolute inset-y-0 right-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#568568] transition hover:text-[#244638]"
                                            >
                                                {showConfirmPassword ? (
                                                    <EyeOff size={16} />
                                                ) : (
                                                    <Eye size={16} />
                                                )}
                                                {showConfirmPassword ? "Hide" : "Show"}
                                            </button>
                                        </div>

                                        {fieldError("confirm_password")}
                                    </div>
                                </div>

                                <div className="mt-9">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="group flex w-full items-center justify-between bg-[#244638] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#193629] focus:outline-none focus:ring-2 focus:ring-[#568568] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <span>
                                            {loading
                                                ? "Creating account..."
                                                : "Create your account"}
                                        </span>

                                        <ArrowUpRight
                                            size={18}
                                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        />
                                    </button>

                                    <p className="mt-5 text-center text-sm text-[#78847C]">
                                        Already have an account?{" "}
                                        <Link
                                            href="/login"
                                            className="font-semibold text-[#244638] transition hover:text-[#B88755]"
                                        >
                                            Sign in
                                        </Link>
                                    </p>
                                </div>

                                <div className="mt-7 border-t border-[#EAEAE3] pt-5">
                                    <p className="text-center text-xs leading-6 text-[#A0A9A2]">
                                        By creating an account, you agree to use
                                        JaggaPoint responsibly and provide accurate
                                        information.
                                    </p>
                                </div>
                            </form>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
