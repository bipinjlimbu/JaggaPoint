import Link from "next/link";
import {
    ArrowRight,
    Search,
    UserRound,
    ShieldCheck,
    MapPin,
    FileText,
    MessageCircle,
    Mail,
    ChevronDown,
    CircleHelp,
} from "lucide-react";

const helpCategories = [
    {
        number: "01",
        title: "Getting started",
        description: "Learn the basics of using JaggaPoint and managing your account.",
        icon: UserRound,
    },
    {
        number: "02",
        title: "Finding land",
        description: "Understand how to explore land listings and review property details.",
        icon: Search,
    },
    {
        number: "03",
        title: "Listing land",
        description: "Get familiar with preparing and managing your land listing.",
        icon: FileText,
    },
    {
        number: "04",
        title: "Account and security",
        description: "Find help with account access, profile information, and verification.",
        icon: ShieldCheck,
    },
];

const faqs = [
    {
        question: "What is JaggaPoint?",
        answer:
            "JaggaPoint is a land-focused marketplace designed to help people discover land listings and connect with potential buyers and sellers through one platform.",
    },
    {
        question: "Do I need an account to explore land listings?",
        answer:
            "You can explore publicly available land listings. Some account-related actions may require you to sign in.",
    },
    {
        question: "How can I create a land listing?",
        answer:
            "Sign in to your JaggaPoint account and visit your dashboard. If listing creation is available for your account, you can start the process from there.",
    },
    {
        question: "Why do I need to verify my email?",
        answer:
            "Email verification helps confirm that you have access to the email address associated with your account. Certain account features may remain unavailable until verification is complete.",
    },
    {
        question: "Can I use one account as both a buyer and a seller?",
        answer:
            "Yes. JaggaPoint is designed around a single account, so you do not need separate buyer and seller accounts.",
    },
    {
        question: "How can I update my account information?",
        answer:
            "Sign in, open your profile page, and use the Edit Profile option to update the information supported by your account.",
    },
    {
        question: "How do I know whether a land listing is genuine?",
        answer:
            "Review the listing details carefully and independently verify important information, including ownership documents, land boundaries, access, and legal status, before making any transaction.",
    },
    {
        question: "What should I do if I experience a problem?",
        answer:
            "If you encounter an account, listing, or platform issue, use the contact page to reach out with a clear description of the problem.",
    },
];

export default function HelpPage() {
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
                                    Help Center
                                </span>
                            </div>

                            <h1 className="max-w-2xl text-5xl leading-[1.12] font-semibold tracking-tight text-[#193629] sm:text-6xl lg:text-7xl">
                                Find the answers
                                <span className="block font-normal text-[#568568]">
                                    you are looking for.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-xl text-base leading-8 text-[#78847C] sm:text-lg">
                                A helpful place to understand JaggaPoint, explore
                                its features, and find guidance when you need it.
                            </p>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <a
                                    href="#frequently-asked"
                                    className="inline-flex items-center gap-3 rounded-full bg-[#244638] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#193629]"
                                >
                                    Browse common questions
                                    <ArrowRight size={17} />
                                </a>

                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 rounded-full border border-[#244638]/25 px-7 py-4 text-sm font-semibold text-[#244638] transition hover:bg-[#E8F0E9]"
                                >
                                    Contact support
                                </Link>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#F1E7D9]" />
                            <div className="absolute -bottom-5 -left-5 h-36 w-36 rounded-full bg-[#E8F0E9]" />

                            <div className="relative rounded-[2rem] border border-[#E3E3D9] bg-white p-8 shadow-[0_20px_60px_rgba(36,70,56,0.07)] sm:p-10">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F0E9] text-[#244638]">
                                    <CircleHelp size={28} strokeWidth={1.7} />
                                </div>

                                <p className="mt-9 text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                                    Here to help
                                </p>

                                <h2 className="mt-3 text-3xl leading-tight font-semibold text-[#193629]">
                                    Your land journey, made clearer.
                                </h2>

                                <p className="mt-4 text-sm leading-7 text-[#78847C]">
                                    Whether you are discovering land, managing
                                    your account, or preparing a listing, start
                                    with the guidance below.
                                </p>

                                <div className="mt-8 border-t border-[#E3E3D9] pt-6">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-[#34443B]">
                                            Frequently asked questions
                                        </span>
                                        <span className="text-sm font-semibold text-[#94683D]">
                                            08 topics
                                        </span>
                                    </div>
                                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#F1E7D9]">
                                        <div className="h-full w-3/4 rounded-full bg-[#568568]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Help categories */}
            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                <div className="mb-12 max-w-2xl">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#94683D]">
                        Explore by topic
                    </p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#193629] sm:text-4xl">
                        What do you need help with?
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#78847C] sm:text-base">
                        Start with a topic to find guidance related to the
                        different parts of the JaggaPoint experience.
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    {helpCategories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <a
                                key={category.number}
                                href="#frequently-asked"
                                className="group rounded-2xl border border-[#E3E3D9] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B88755]/50 hover:shadow-[0_16px_35px_rgba(36,70,56,0.06)] sm:p-8"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F0E9] text-[#244638] transition group-hover:bg-[#244638] group-hover:text-white">
                                        <Icon size={22} strokeWidth={1.8} />
                                    </div>
                                    <span className="text-sm font-semibold text-[#B88755]">
                                        {category.number}
                                    </span>
                                </div>

                                <h3 className="mt-7 text-xl font-semibold text-[#193629]">
                                    {category.title}
                                </h3>

                                <p className="mt-3 max-w-md text-sm leading-7 text-[#78847C]">
                                    {category.description}
                                </p>

                                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#355D49]">
                                    Explore topic
                                    <ArrowRight
                                        size={16}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </div>
                            </a>
                        );
                    })}
                </div>
            </section>

            {/* FAQ */}
            <section
                id="frequently-asked"
                className="border-y border-[#E3E3D9] bg-white"
            >
                <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                    <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr]">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#94683D]">
                                Common questions
                            </p>

                            <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-[#193629] sm:text-4xl">
                                Frequently asked questions.
                            </h2>

                            <p className="mt-5 text-sm leading-7 text-[#78847C]">
                                Quick answers to help you understand the
                                platform and make better use of JaggaPoint.
                            </p>

                            <div className="mt-9 rounded-2xl bg-[#F5F3EC] p-6">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1E7D9] text-[#94683D]">
                                    <MessageCircle size={21} />
                                </div>

                                <h3 className="mt-5 text-lg font-semibold text-[#193629]">
                                    Still need help?
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#78847C]">
                                    Our contact page is the place to send
                                    questions or report an issue.
                                </p>

                                <Link
                                    href="/contact"
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#355D49] transition hover:text-[#94683D]"
                                >
                                    Get in touch
                                    <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>

                        <div className="divide-y divide-[#E3E3D9] border-y border-[#E3E3D9]">
                            {faqs.map((faq, index) => (
                                <details
                                    key={faq.question}
                                    className="group py-6"
                                    open={index === 0}
                                >
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                                        <span className="text-base font-semibold text-[#193629] sm:text-lg">
                                            {faq.question}
                                        </span>
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8F0E9] text-[#244638] transition group-open:rotate-180">
                                            <ChevronDown size={18} />
                                        </span>
                                    </summary>

                                    <p className="max-w-2xl pt-4 pr-10 text-sm leading-7 text-[#78847C]">
                                        {faq.answer}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#193629] px-8 py-12 sm:px-12 sm:py-16 lg:px-16">
                    <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
                    <div className="absolute -right-8 -top-16 h-48 w-48 rounded-full border border-white/10" />

                    <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#CBA477]">
                                Need more assistance?
                            </p>

                            <h2 className="mt-4 text-3xl leading-tight font-semibold text-white sm:text-4xl">
                                Sometimes, a conversation makes all the
                                difference.
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-white/65">
                                Reach out through our contact page if you
                                cannot find the information you need.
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
