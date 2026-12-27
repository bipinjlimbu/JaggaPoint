import Link from "next/link";
import {
    ArrowRight,
    ShieldCheck,
    UserRound,
    Database,
    LockKeyhole,
    FileText,
    Eye,
    Mail,
    MapPin,
    Settings2,
} from "lucide-react";

const privacySections = [
    {
        number: "01",
        title: "Information we collect",
        icon: Database,
        content: [
            {
                heading: "Account information",
                text: "When you create an account, we may collect information such as your username, name, email address, phone number, and profile picture.",
            },
            {
                heading: "Land listing information",
                text: "When you submit a land listing, information you provide may include property descriptions, location details, land area, pricing, photographs, and other listing-related information.",
            },
            {
                heading: "Communication information",
                text: "Information you provide when contacting us or communicating through platform features may be used to understand and respond to your requests.",
            },
        ],
    },
    {
        number: "02",
        title: "How we use information",
        icon: Settings2,
        content: [
            {
                heading: "Providing platform services",
                text: "We use relevant information to create and manage accounts, display land listings, and support the platform's available features.",
            },
            {
                heading: "Account management",
                text: "Account information may be used for authentication, email verification, profile updates, and account-related communication.",
            },
            {
                heading: "Platform improvement",
                text: "Information may help us understand platform issues, improve usability, and maintain the overall functionality of JaggaPoint.",
            },
        ],
    },
    {
        number: "03",
        title: "Information visibility",
        icon: Eye,
        content: [
            {
                heading: "Public listing details",
                text: "Information submitted as part of a public land listing may be visible to other platform visitors. Avoid including personal or confidential information in public descriptions.",
            },
            {
                heading: "Account information",
                text: "Certain account details may be used within the platform to support account-related features. Not all personal account information is intended for public display.",
            },
            {
                heading: "Your responsibility",
                text: "Before publishing a listing, review its information and photographs to ensure you are comfortable sharing them with other users.",
            },
        ],
    },
    {
        number: "04",
        title: "Data security",
        icon: LockKeyhole,
        content: [
            {
                heading: "Protecting information",
                text: "We aim to handle account and platform information responsibly and use appropriate measures to help protect it.",
            },
            {
                heading: "Account responsibility",
                text: "Keep your login credentials confidential and avoid sharing access to your account with others.",
            },
            {
                heading: "Security limitations",
                text: "No online platform or method of electronic storage can be guaranteed to be completely secure. Users should exercise care when sharing information online.",
            },
        ],
    },
    {
        number: "05",
        title: "Data retention and account deletion",
        icon: FileText,
        content: [
            {
                heading: "Retaining information",
                text: "Information may be retained for as long as necessary to provide platform services, manage accounts, address issues, or meet applicable obligations.",
            },
            {
                heading: "Account deletion",
                text: "You may have the option to request deletion of your account through the available account settings or profile features.",
            },
            {
                heading: "Remaining information",
                text: "Some information may need to be retained where required for legitimate operational, security, or legal purposes.",
            },
        ],
    },
    {
        number: "06",
        title: "Your choices and contact",
        icon: UserRound,
        content: [
            {
                heading: "Updating your information",
                text: "You can use the profile features available in JaggaPoint to review and update supported account information.",
            },
            {
                heading: "Managing your account",
                text: "You are responsible for ensuring that the information associated with your account is accurate and up to date.",
            },
            {
                heading: "Privacy questions",
                text: "If you have questions or concerns about privacy or the handling of your information, you can contact us through our contact page.",
            },
        ],
    },
];

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-[#F5F3EC] text-[#244638]">
            {/* Hero */}
            <section className="relative overflow-hidden border-b border-[#E3E3D9]">
                <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                    <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
                        <div>
                            <div className="mb-7 flex items-center gap-3">
                                <span className="h-px w-10 bg-[#B88755]" />
                                <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#94683D]">
                                    Privacy Policy
                                </span>
                            </div>

                            <h1 className="max-w-2xl text-5xl leading-[1.12] font-semibold tracking-tight text-[#193629] sm:text-6xl lg:text-7xl">
                                Your information
                                <span className="block font-normal text-[#568568]">
                                    deserves care.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-xl text-base leading-8 text-[#78847C] sm:text-lg">
                                This page explains the types of information
                                associated with your use of JaggaPoint, how it
                                may be used, and the choices available to you.
                            </p>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <a
                                    href="#privacy-details"
                                    className="inline-flex items-center gap-3 rounded-full bg-[#244638] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#193629]"
                                >
                                    Read the policy
                                    <ArrowRight size={17} />
                                </a>

                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 rounded-full border border-[#244638]/25 px-7 py-4 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9]"
                                >
                                    Contact us
                                </Link>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#F1E7D9]" />
                            <div className="absolute -bottom-5 -left-5 h-36 w-36 rounded-full bg-[#E8F0E9]" />

                            <div className="relative rounded-[2rem] border border-[#E3E3D9] bg-white p-8 shadow-[0_20px_60px_rgba(36,70,56,0.07)] sm:p-10">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F0E9] text-[#244638]">
                                    <ShieldCheck size={29} strokeWidth={1.7} />
                                </div>

                                <p className="mt-9 text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                                    Privacy matters
                                </p>

                                <h2 className="mt-3 text-3xl leading-tight font-semibold text-[#193629]">
                                    Understand how your information is handled.
                                </h2>

                                <p className="mt-4 text-sm leading-7 text-[#78847C]">
                                    Clear information helps you make informed
                                    decisions about the details you share
                                    while using JaggaPoint.
                                </p>

                                <div className="mt-8 border-t border-[#E3E3D9] pt-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1E7D9] text-[#94683D]">
                                            <LockKeyhole size={17} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-[#193629]">
                                                Account information
                                            </p>
                                            <p className="mt-1 text-xs text-[#78847C]">
                                                Handle your details thoughtfully.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F0E9] text-[#244638]">
                                            <MapPin size={17} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-[#193629]">
                                                Listing information
                                            </p>
                                            <p className="mt-1 text-xs text-[#78847C]">
                                                Review details before publishing.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Policy introduction */}
            <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
                <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#94683D]">
                            An overview
                        </p>
                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629]">
                            A more informed experience.
                        </h2>
                    </div>

                    <div className="max-w-3xl">
                        <p className="text-base leading-8 text-[#78847C]">
                            JaggaPoint is a land-focused marketplace. Using
                            the platform may involve sharing account details,
                            profile information, and information about land
                            listings. This policy describes general principles
                            for handling that information.
                        </p>

                        <p className="mt-5 text-base leading-8 text-[#78847C]">
                            Please read this policy carefully before using the
                            platform. It should be read together with any
                            additional notices or terms that apply to specific
                            services.
                        </p>
                    </div>
                </div>
            </section>

            {/* Privacy sections */}
            <section
                id="privacy-details"
                className="border-y border-[#E3E3D9] bg-white"
            >
                <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                    <div className="mb-14 max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#94683D]">
                            Policy details
                        </p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629] sm:text-4xl">
                            How information fits into JaggaPoint.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-[#78847C] sm:text-base">
                            The following sections explain the main
                            information-handling topics relevant to the
                            platform.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {privacySections.map((section) => {
                            const Icon = section.icon;

                            return (
                                <article
                                    key={section.number}
                                    className="grid gap-8 rounded-2xl border border-[#E3E3D9] p-7 sm:p-9 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12"
                                >
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F0E9] text-[#244638]">
                                                <Icon size={22} strokeWidth={1.8} />
                                            </div>

                                            <span className="text-sm font-semibold text-[#B88755]">
                                                {section.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-7 text-xl font-semibold text-[#193629] sm:text-2xl">
                                            {section.title}
                                        </h3>
                                    </div>

                                    <div className="divide-y divide-[#E3E3D9]">
                                        {section.content.map((item) => (
                                            <div
                                                key={item.heading}
                                                className="py-5 first:pt-0 last:pb-0"
                                            >
                                                <h4 className="text-sm font-semibold text-[#355D49]">
                                                    {item.heading}
                                                </h4>

                                                <p className="mt-2 text-sm leading-7 text-[#78847C]">
                                                    {item.text}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* User responsibility */}
            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#94683D]">
                            A shared responsibility
                        </p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629] sm:text-4xl">
                            Share information thoughtfully.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-[#78847C] sm:text-base">
                            Your privacy also depends on the information you
                            choose to publish. Before sharing details through
                            JaggaPoint, consider whether they are necessary
                            and appropriate for other users to see.
                        </p>
                    </div>

                    <div className="rounded-[2rem] border border-[#E3E3D9] bg-white p-8 sm:p-10">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1E7D9] text-[#94683D]">
                            <Eye size={22} />
                        </div>

                        <h3 className="mt-6 text-xl font-semibold text-[#193629]">
                            Before publishing a listing
                        </h3>

                        <ul className="mt-5 space-y-4">
                            {[
                                "Review property descriptions and photographs.",
                                "Avoid including unnecessary personal information.",
                                "Check that you are comfortable sharing location details.",
                                "Only submit information you are authorized to share.",
                            ].map((item, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-3 text-sm leading-6 text-[#78847C]"
                                >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#568568]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-16 lg:pb-24">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#193629] px-8 py-12 sm:px-12 sm:py-16 lg:px-16">
                    <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
                    <div className="absolute -right-8 -top-16 h-48 w-48 rounded-full border border-white/10" />

                    <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#CBA477]">
                                Questions about privacy?
                            </p>

                            <h2 className="mt-4 text-3xl leading-tight font-semibold text-white sm:text-4xl">
                                We welcome your questions.
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-white/65">
                                If you have a question about your information
                                or this policy, get in touch through our
                                contact page.
                            </p>
                        </div>

                        <Link
                            href="/contact"
                            className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full bg-[#CBA477] px-7 py-4 text-sm font-semibold text-[#193629] transition hover:bg-[#B88755] lg:self-center"
                        >
                            <Mail size={17} />
                            Contact us
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
