import Link from "next/link";
import {
    ArrowRight,
    Search,
    MapPin,
    FileText,
    Users,
    UserRound,
    ShieldCheck,
    Compass,
    CheckCircle2,
} from "lucide-react";

const services = [
    {
        number: "01",
        title: "Land Discovery",
        description:
            "Explore land listings in different locations across Nepal. Browse available opportunities and find properties that match your interests.",
        details: [
            "Browse available land listings",
            "Explore different locations",
            "Compare property details",
        ],
        icon: Search,
    },
    {
        number: "02",
        title: "Land Listing",
        description:
            "Present your land to potential buyers through organized property listings containing important information and photographs.",
        details: [
            "Create land listings",
            "Add property information",
            "Upload land photographs",
        ],
        icon: FileText,
    },
    {
        number: "03",
        title: "Location Exploration",
        description:
            "Understand where a property is located and explore its surrounding area using the location information provided with listings.",
        details: [
            "View property locations",
            "Explore geographical details",
            "Understand local surroundings",
        ],
        icon: MapPin,
    },
    {
        number: "04",
        title: "Buyer and Seller Connection",
        description:
            "Find potential opportunities and connect with the people behind land listings to begin discussions about a property.",
        details: [
            "Discover potential sellers",
            "Show interest in listings",
            "Start property inquiries",
        ],
        icon: Users,
    },
];

const steps = [
    {
        number: "01",
        title: "Explore",
        description:
            "Browse land listings and discover properties in your preferred locations.",
    },
    {
        number: "02",
        title: "Evaluate",
        description:
            "Review available information such as location, area, price, and photographs.",
    },
    {
        number: "03",
        title: "Connect",
        description:
            "Reach out regarding a listing and take the next step in your property search.",
    },
];

const benefits = [
    {
        title: "Focused on land",
        description:
            "A dedicated marketplace designed specifically for land listings rather than a general property platform.",
        icon: Compass,
    },
    {
        title: "Organized information",
        description:
            "Important property details are presented in a structured way to make browsing easier.",
        icon: FileText,
    },
    {
        title: "Account management",
        description:
            "Manage your account and access your available marketplace activities from your dashboard.",
        icon: UserRound,
    },
    {
        title: "A more connected experience",
        description:
            "Bring land seekers and land owners together through a shared digital marketplace.",
        icon: ShieldCheck,
    },
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen overflow-hidden bg-[#F5F3EC] text-[#193629]">
            {/* Hero Section */}
            <section className="relative border-b border-[#E3E3D9]">
                <div className="pointer-events-none absolute -right-40 -top-32 h-[540px] w-[540px] rounded-full border border-[#DCDDD1]" />
                <div className="pointer-events-none absolute -right-20 -top-12 h-[360px] w-[360px] rounded-full border border-[#DCDDD1]" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-12 lg:py-32">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-px w-10 bg-[#B88755]" />
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#94683D]">
                                Our Services
                            </p>
                        </div>

                        <h1 className="mt-8 max-w-2xl text-5xl leading-[1.12] font-semibold tracking-tight text-[#193629] sm:text-6xl lg:text-7xl">
                            Everything starts
                            <span className="block text-[#568568]">
                                with the land.
                            </span>
                        </h1>

                        <p className="mt-8 max-w-xl text-base leading-8 text-[#78847C] sm:text-lg">
                            JaggaPoint brings essential land marketplace
                            activities together, helping people discover
                            opportunities, present their properties, and
                            connect with potential buyers and sellers across
                            Nepal.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <Link
                                href="/properties"
                                className="group inline-flex items-center gap-3 bg-[#244638] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#193629]"
                            >
                                Explore Lands
                                <ArrowRight
                                    size={17}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 border border-[#244638]/25 px-7 py-4 text-sm font-semibold text-[#244638] transition hover:border-[#244638] hover:bg-white"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative">
                        <div className="border border-[#DCDDD1] bg-white p-5 shadow-[0_20px_60px_rgba(25,54,41,0.06)] sm:p-8">
                            <div className="flex items-center justify-between border-b border-[#EAEAE3] pb-5">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94683D]">
                                        The marketplace
                                    </p>

                                    <h2 className="mt-2 text-xl font-semibold text-[#193629]">
                                        One place for land
                                    </h2>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center bg-[#E8F0E9] text-[#244638]">
                                    <Compass size={24} />
                                </div>
                            </div>

                            <div className="mt-7 space-y-3">
                                <div className="flex items-center gap-4 border border-[#E3E3D9] bg-[#F5F3EC] p-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#E8F0E9] text-[#244638]">
                                        <Search size={21} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold text-[#244638]">
                                            Discover land
                                        </p>
                                        <p className="mt-1 text-xs text-[#78847C]">
                                            Find available opportunities
                                        </p>
                                    </div>

                                    <ArrowRight
                                        size={17}
                                        className="text-[#B88755]"
                                    />
                                </div>

                                <div className="flex items-center gap-4 border border-[#E3E3D9] bg-[#F5F3EC] p-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F1E7D9] text-[#94683D]">
                                        <FileText size={21} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold text-[#244638]">
                                            Present your land
                                        </p>
                                        <p className="mt-1 text-xs text-[#78847C]">
                                            Create property listings
                                        </p>
                                    </div>

                                    <ArrowRight
                                        size={17}
                                        className="text-[#B88755]"
                                    />
                                </div>

                                <div className="flex items-center gap-4 border border-[#E3E3D9] bg-[#F5F3EC] p-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#E8F0E9] text-[#244638]">
                                        <Users size={21} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold text-[#244638]">
                                            Make connections
                                        </p>
                                        <p className="mt-1 text-xs text-[#78847C]">
                                            Connect with buyers and sellers
                                        </p>
                                    </div>

                                    <ArrowRight
                                        size={17}
                                        className="text-[#B88755]"
                                    />
                                </div>
                            </div>

                            <div className="mt-6 flex items-center gap-3 border-t border-[#EAEAE3] pt-5">
                                <div className="flex h-9 w-9 items-center justify-center bg-[#244638] text-white">
                                    <MapPin size={17} />
                                </div>

                                <p className="text-xs leading-5 text-[#78847C]">
                                    A dedicated land marketplace for Nepal.
                                </p>
                            </div>
                        </div>

                        <div className="absolute -bottom-5 -right-4 -z-0 h-28 w-28 border-b border-r border-[#B88755]/50" />
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
                <div className="max-w-2xl">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                        What we offer
                    </p>

                    <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#193629] sm:text-5xl">
                        Built around your land journey.
                    </h2>

                    <p className="mt-6 text-sm leading-7 text-[#78847C] sm:text-base">
                        From finding a suitable plot to presenting your own
                        land, JaggaPoint focuses on the essential activities
                        of a land marketplace.
                    </p>
                </div>

                <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <article
                                key={service.number}
                                className="border-t border-[#DCDDD1] pt-7"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold tracking-widest text-[#B88755]">
                                        {service.number}
                                    </span>

                                    <div className="flex h-12 w-12 items-center justify-center bg-[#E8F0E9] text-[#244638]">
                                        <Icon size={22} strokeWidth={1.6} />
                                    </div>
                                </div>

                                <h3 className="mt-7 text-2xl font-semibold tracking-tight text-[#244638]">
                                    {service.title}
                                </h3>

                                <p className="mt-4 max-w-lg text-sm leading-7 text-[#78847C]">
                                    {service.description}
                                </p>

                                <ul className="mt-6 space-y-3">
                                    {service.details.map((detail) => (
                                        <li
                                            key={detail}
                                            className="flex items-center gap-3 text-sm text-[#34443B]"
                                        >
                                            <CheckCircle2
                                                size={16}
                                                className="shrink-0 text-[#568568]"
                                            />
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* Process Section */}
            <section className="border-y border-[#E3E3D9] bg-[#E8F0E9]/55">
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
                    <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                                Simple process
                            </p>

                            <h2 className="mt-5 max-w-sm text-3xl leading-tight font-semibold tracking-tight text-[#193629] sm:text-5xl">
                                From discovery to connection.
                            </h2>

                            <p className="mt-6 max-w-sm text-sm leading-7 text-[#78847C]">
                                A straightforward way to explore available
                                land and take the next step toward an
                                opportunity.
                            </p>
                        </div>

                        <div className="space-y-0">
                            {steps.map((step, index) => (
                                <div
                                    key={step.number}
                                    className="grid grid-cols-[55px_1fr] gap-5 border-t border-[#DCDDD1] py-8 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[75px_1fr] sm:gap-8"
                                >
                                    <span className="text-sm font-bold tracking-widest text-[#B88755]">
                                        {step.number}
                                    </span>

                                    <div>
                                        <h3 className="text-xl font-semibold text-[#244638]">
                                            {step.title}
                                        </h3>

                                        <p className="mt-3 max-w-lg text-sm leading-7 text-[#78847C]">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why JaggaPoint */}
            <section className="border-b border-[#E3E3D9] bg-white">
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
                    <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                                Why JaggaPoint
                            </p>

                            <h2 className="mt-5 max-w-sm text-3xl leading-tight font-semibold tracking-tight text-[#193629] sm:text-5xl">
                                A focused approach to land.
                            </h2>

                            <p className="mt-6 max-w-sm text-sm leading-7 text-[#78847C]">
                                We believe finding and presenting land should
                                feel organized, understandable, and accessible.
                            </p>
                        </div>

                        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
                            {benefits.map((benefit, index) => {
                                const Icon = benefit.icon;

                                return (
                                    <div
                                        key={benefit.title}
                                        className="border-t border-[#E3E3D9] pt-6"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold tracking-widest text-[#B88755]">
                                                0{index + 1}
                                            </span>

                                            <Icon
                                                size={21}
                                                strokeWidth={1.6}
                                                className="text-[#568568]"
                                            />
                                        </div>

                                        <h3 className="mt-6 text-xl font-semibold text-[#244638]">
                                            {benefit.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-[#78847C]">
                                            {benefit.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-[#193629]">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:px-12">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#CBA477]">
                            Find your opportunity
                        </p>

                        <h2 className="mt-5 max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-white sm:text-5xl">
                            Ready to explore land?
                        </h2>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                            Discover available listings and take the first
                            step toward your next land opportunity.
                        </p>
                    </div>

                    <Link
                        href="/properties"
                        className="group inline-flex shrink-0 items-center gap-3 bg-[#CBA477] px-7 py-4 text-sm font-semibold text-[#193629] transition hover:bg-[#F1E7D9]"
                    >
                        Browse Land Listings
                        <ArrowRight
                            size={17}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </Link>
                </div>
            </section>
        </main>
    );
}
