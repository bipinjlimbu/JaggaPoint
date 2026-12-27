import Link from "next/link";
import {
    ArrowRight,
    Compass,
    ShieldCheck,
    MapPinned,
    Eye,
    Handshake,
    Target,
    Leaf,
} from "lucide-react";

const values = [
    {
        number: "01",
        title: "Transparency",
        description:
            "We believe land information should be clear and accessible, helping people make informed decisions with confidence.",
        icon: Eye,
    },
    {
        number: "02",
        title: "Trust",
        description:
            "We aim to create a dependable platform where land buyers and sellers can connect through a more organized process.",
        icon: ShieldCheck,
    },
    {
        number: "03",
        title: "Accessibility",
        description:
            "We make discovering land opportunities simpler by bringing property information into one accessible place.",
        icon: MapPinned,
    },
    {
        number: "04",
        title: "Connection",
        description:
            "We bring buyers and sellers together, making it easier to discover opportunities and start meaningful conversations.",
        icon: Handshake,
    },
];

const highlights = [
    {
        number: "01",
        title: "Discover land",
        description:
            "Explore land listings and discover opportunities across different locations in Nepal.",
    },
    {
        number: "02",
        title: "Understand details",
        description:
            "Review important property information, including location, land area, pricing, and available details.",
    },
    {
        number: "03",
        title: "Connect directly",
        description:
            "Find land that matches your interests and connect with the people behind the listings.",
    },
];

export default function AboutPage() {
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
                                About JaggaPoint
                            </p>
                        </div>

                        <h1 className="mt-8 max-w-2xl text-5xl leading-[1.12] font-semibold tracking-tight text-[#193629] sm:text-6xl lg:text-7xl">
                            A clearer way to
                            <span className="block text-[#568568]">
                                discover land.
                            </span>
                        </h1>

                        <p className="mt-8 max-w-xl text-base leading-8 text-[#78847C] sm:text-lg">
                            JaggaPoint is a land-focused marketplace designed
                            to make discovering land opportunities and
                            connecting buyers with sellers simpler across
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
                                Get in Touch
                            </Link>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="relative border border-[#DCDDD1] bg-white p-5 shadow-[0_20px_60px_rgba(25,54,41,0.06)] sm:p-8">
                            <div className="flex items-center justify-between border-b border-[#EAEAE3] pb-5">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94683D]">
                                        Our focus
                                    </p>
                                    <h2 className="mt-2 text-xl font-semibold text-[#193629]">
                                        Land opportunities
                                    </h2>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center bg-[#E8F0E9] text-[#244638]">
                                    <Compass size={23} />
                                </div>
                            </div>

                            <div className="relative mt-7 flex min-h-[250px] items-center justify-center overflow-hidden bg-[#E8F0E9] p-6 sm:min-h-[290px]">
                                <div className="absolute inset-0 opacity-40">
                                    <div className="absolute left-[15%] top-0 h-full w-px rotate-[25deg] bg-[#568568]" />
                                    <div className="absolute left-[45%] top-0 h-full w-px rotate-[25deg] bg-[#568568]" />
                                    <div className="absolute left-[75%] top-0 h-full w-px rotate-[25deg] bg-[#568568]" />
                                    <div className="absolute left-0 top-[30%] h-px w-full rotate-[-12deg] bg-[#568568]" />
                                    <div className="absolute left-0 top-[65%] h-px w-full rotate-[-12deg] bg-[#568568]" />
                                </div>

                                <div className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full border border-[#568568]/40 bg-white/80 shadow-sm">
                                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#244638] text-white">
                                        <MapPinned size={40} strokeWidth={1.5} />
                                    </div>
                                </div>

                                <div className="absolute bottom-5 left-5 bg-white px-4 py-3 shadow-sm">
                                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#78847C]">
                                        Built around
                                    </p>
                                    <p className="mt-1 text-sm font-semibold text-[#244638]">
                                        Land in Nepal
                                    </p>
                                </div>

                                <div className="absolute right-5 top-5 h-3 w-3 rounded-full bg-[#B88755]" />
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <div className="border-l-2 border-[#B88755] pl-4">
                                    <p className="text-sm font-semibold text-[#244638]">
                                        Buyers
                                    </p>
                                    <p className="mt-1 text-xs leading-5 text-[#78847C]">
                                        Discover available land opportunities.
                                    </p>
                                </div>

                                <div className="border-l-2 border-[#568568] pl-4">
                                    <p className="text-sm font-semibold text-[#244638]">
                                        Sellers
                                    </p>
                                    <p className="mt-1 text-xs leading-5 text-[#78847C]">
                                        Present land listings to interested buyers.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-5 -right-4 -z-0 h-28 w-28 border-b border-r border-[#B88755]/50" />
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
                <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                            Who we are
                        </p>

                        <h2 className="mt-5 max-w-sm text-3xl leading-tight font-semibold tracking-tight text-[#193629] sm:text-4xl">
                            Making land discovery more straightforward.
                        </h2>
                    </div>

                    <div className="space-y-6 text-base leading-8 text-[#78847C]">
                        <p>
                            Finding suitable land can involve searching
                            through different sources, comparing information,
                            and contacting multiple people. JaggaPoint aims to
                            bring this experience into a more organized
                            digital platform.
                        </p>

                        <p>
                            Our focus is exclusively on land. Whether someone
                            is looking for a plot to purchase or wants to
                            present land for sale, JaggaPoint provides a
                            dedicated space to discover listings, understand
                            available details, and connect with others.
                        </p>

                        <p>
                            We are building JaggaPoint with a simple idea:
                            make land information easier to discover and the
                            process of finding opportunities more accessible.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission and Vision */}
            <section className="border-y border-[#E3E3D9] bg-[#E8F0E9]/55">
                <div className="mx-auto grid max-w-7xl gap-0 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
                    <div className="py-16 lg:border-r lg:border-[#DCDDD1] lg:py-24 lg:pr-16">
                        <div className="flex h-12 w-12 items-center justify-center bg-white text-[#244638]">
                            <Target size={23} />
                        </div>

                        <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                            Our mission
                        </p>

                        <h2 className="mt-4 max-w-md text-3xl leading-tight font-semibold tracking-tight text-[#193629] sm:text-4xl">
                            Simplify the way people discover land.
                        </h2>

                        <p className="mt-6 max-w-lg text-sm leading-8 text-[#78847C] sm:text-base">
                            To provide a focused and accessible platform where
                            people can explore land listings, understand
                            available property information, and connect with
                            buyers and sellers more conveniently.
                        </p>
                    </div>

                    <div className="border-t border-[#DCDDD1] py-16 lg:border-t-0 lg:py-24 lg:pl-16">
                        <div className="flex h-12 w-12 items-center justify-center bg-white text-[#244638]">
                            <Leaf size={23} />
                        </div>

                        <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                            Our vision
                        </p>

                        <h2 className="mt-4 max-w-md text-3xl leading-tight font-semibold tracking-tight text-[#193629] sm:text-4xl">
                            A more connected land marketplace.
                        </h2>

                        <p className="mt-6 max-w-lg text-sm leading-8 text-[#78847C] sm:text-base">
                            To build a trusted digital destination for land
                            discovery in Nepal, where useful information and
                            meaningful connections make property exploration
                            easier for everyone.
                        </p>
                    </div>
                </div>
            </section>

            {/* Platform Process */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
                <div className="max-w-2xl">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                        How it works
                    </p>

                    <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#193629] sm:text-5xl">
                        Land discovery, made simpler.
                    </h2>

                    <p className="mt-6 text-sm leading-7 text-[#78847C] sm:text-base">
                        JaggaPoint brings the essential steps of discovering
                        land opportunities together in one place.
                    </p>
                </div>

                <div className="mt-14 grid gap-0 border-y border-[#DCDDD1] md:grid-cols-3 md:divide-x md:divide-[#DCDDD1]">
                    {highlights.map((item) => (
                        <div
                            key={item.number}
                            className="py-9 md:px-8 md:py-10 first:md:pl-0 last:md:pr-0"
                        >
                            <p className="text-sm font-bold tracking-widest text-[#B88755]">
                                {item.number}
                            </p>

                            <h3 className="mt-6 text-xl font-semibold text-[#244638]">
                                {item.title}
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-[#78847C]">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Core Values */}
            <section className="border-t border-[#E3E3D9] bg-white">
                <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
                    <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94683D]">
                                What guides us
                            </p>

                            <h2 className="mt-5 max-w-sm text-3xl leading-tight font-semibold tracking-tight text-[#193629] sm:text-5xl">
                                The principles behind JaggaPoint.
                            </h2>

                            <p className="mt-6 max-w-sm text-sm leading-7 text-[#78847C]">
                                We believe a useful marketplace starts with
                                clarity, accessibility, and a dependable
                                experience.
                            </p>
                        </div>

                        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
                            {values.map((value) => {
                                const Icon = value.icon;

                                return (
                                    <div
                                        key={value.number}
                                        className="border-t border-[#E3E3D9] pt-6"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold tracking-widest text-[#B88755]">
                                                {value.number}
                                            </span>

                                            <Icon
                                                size={21}
                                                strokeWidth={1.6}
                                                className="text-[#568568]"
                                            />
                                        </div>

                                        <h3 className="mt-6 text-xl font-semibold text-[#244638]">
                                            {value.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-[#78847C]">
                                            {value.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="bg-[#193629]">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:px-12">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#CBA477]">
                            Start exploring
                        </p>

                        <h2 className="mt-5 max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-white sm:text-5xl">
                            Your next land opportunity starts here.
                        </h2>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                            Explore land listings and discover what is
                            available across Nepal with JaggaPoint.
                        </p>
                    </div>

                    <Link
                        href="/properties"
                        className="group inline-flex shrink-0 items-center gap-3 bg-[#CBA477] px-7 py-4 text-sm font-semibold text-[#193629] transition hover:bg-[#F1E7D9]"
                    >
                        Explore Lands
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
