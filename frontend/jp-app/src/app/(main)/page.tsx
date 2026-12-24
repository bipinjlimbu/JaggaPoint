import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Trees,
} from "lucide-react";

const featuredProperties = [
  {
    id: 1,
    title: "Residential Land in Budhanilkantha",
    location: "Budhanilkantha, Kathmandu",
    price: "रु. 45,00,000",
    area: "4 Aana",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
    tag: "Featured",
  },
  {
    id: 2,
    title: "Peaceful Land with Road Access",
    location: "Godawari, Lalitpur",
    price: "रु. 32,00,000",
    area: "3 Aana",
    image: "https://images.unsplash.com/photo-1500076656116-558758c991c1",
    tag: "New listing",
  },
  {
    id: 3,
    title: "Spacious Land for Your Dream Home",
    location: "Dhulikhel, Kavrepalanchok",
    price: "रु. 28,00,000",
    area: "5 Aana",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969",
    tag: "Popular",
  },
];

const popularLocations = [
  {
    name: "Kathmandu",
    listings: "Explore land",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa",
  },
  {
    name: "Lalitpur",
    listings: "Explore land",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742",
  },
  {
    name: "Bhaktapur",
    listings: "Explore land",
    image: "https://images.unsplash.com/photo-1605640840605-14ac1855827b",
  },
  {
    name: "Pokhara",
    listings: "Explore land",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Trusted Listings",
    description:
      "Explore reviewed land listings with greater confidence and transparency.",
  },
  {
    icon: MapPin,
    title: "Location Focused",
    description:
      "Discover land across Nepal with clear location information.",
  },
  {
    icon: CheckCircle2,
    title: "Simple Process",
    description:
      "Find land, connect with sellers, and take your next step with ease.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#F5F3EC]">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
            alt="Beautiful green landscape"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#193629]/95 via-[#193629]/75 to-[#193629]/25" />
        </div>

        <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-center px-5 py-20 sm:px-8 lg:min-h-[680px] lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-[#F1E7D9] backdrop-blur-sm">
              <Trees size={16} />
              Discover land across Nepal
            </div>

            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Find the right land.
              <span className="mt-2 block text-[#CBA477]">
                Build your future.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              Explore land opportunities across Nepal.
              Find the right location, compare listings,
              and connect with sellers through JaggaPoint.
            </p>

            {/* Search Panel */}
            <div className="mt-10 max-w-3xl rounded-2xl border border-white/20 bg-white p-3 shadow-2xl sm:p-4">
              <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                <div className="flex items-center gap-3 rounded-xl bg-[#F5F3EC] px-4 py-3">
                  <MapPin
                    size={19}
                    className="shrink-0 text-[#B88755]"
                  />
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="location"
                      className="mb-1 block text-xs font-semibold text-[#78847C]"
                    >
                      Location
                    </label>
                    <select
                      id="location"
                      defaultValue=""
                      className="w-full bg-transparent text-sm font-semibold text-[#244638] outline-none"
                    >
                      <option value="" disabled>
                        Select location
                      </option>
                      <option value="kathmandu">
                        Kathmandu
                      </option>
                      <option value="lalitpur">
                        Lalitpur
                      </option>
                      <option value="bhaktapur">
                        Bhaktapur
                      </option>
                      <option value="pokhara">
                        Pokhara
                      </option>
                      <option value="other">
                        Other locations
                      </option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-[#F5F3EC] px-4 py-3">
                  <SlidersHorizontal
                    size={19}
                    className="shrink-0 text-[#B88755]"
                  />
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="area"
                      className="mb-1 block text-xs font-semibold text-[#78847C]"
                    >
                      Land area
                    </label>
                    <select
                      id="area"
                      defaultValue=""
                      className="w-full bg-transparent text-sm font-semibold text-[#244638] outline-none"
                    >
                      <option value="" disabled>
                        Any area
                      </option>
                      <option value="2-4">
                        2–4 Aana
                      </option>
                      <option value="4-8">
                        4–8 Aana
                      </option>
                      <option value="8-16">
                        8–16 Aana
                      </option>
                      <option value="16+">
                        Above 16 Aana
                      </option>
                    </select>
                  </div>
                </div>

                <Link
                  href="/properties"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#244638] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#193629]"
                >
                  <Search size={18} />
                  Search land
                </Link>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/75">
              <span className="flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-[#CBA477]"
                />
                Land-focused marketplace
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-[#CBA477]"
                />
                Across Nepal
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
              Welcome to JaggaPoint
            </p>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-[#244638] sm:text-4xl">
              A better way to discover your next piece of land.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#78847C]">
              Finding the right land is an important decision.
              JaggaPoint brings land listings and interested
              buyers together in one convenient marketplace,
              helping you explore opportunities with clarity.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#244638] transition hover:text-[#B88755]"
            >
              Learn more about us
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <div className="relative h-[350px] overflow-hidden rounded-3xl sm:h-[420px]">
              <Image
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
                alt="Natural landscape surrounded by mountains"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-[#E3E3D9] bg-white p-5 shadow-xl sm:-left-6 sm:p-6">
              <p className="text-sm font-semibold text-[#78847C]">
                Your next opportunity
              </p>
              <p className="mt-1 text-xl font-bold text-[#244638]">
                Starts with a search.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
                Explore opportunities
              </p>
              <h2 className="text-3xl font-bold text-[#244638] sm:text-4xl">
                Featured land listings
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#78847C]">
                Discover land opportunities worth exploring.
              </p>
            </div>

            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#244638] transition hover:text-[#B88755]"
            >
              View all listings
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredProperties.map((property) => (
              <article
                key={property.id}
                className="group overflow-hidden rounded-2xl border border-[#E3E3D9] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Link href={`/properties/${property.id}`}>
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-[#F1E7D9] px-3 py-1.5 text-xs font-bold text-[#94683D]">
                      {property.tag}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-xs text-[#78847C]">
                      <MapPin
                        size={14}
                        className="text-[#B88755]"
                      />
                      {property.location}
                    </div>

                    <h3 className="mt-3 line-clamp-2 min-h-12 text-lg font-bold text-[#244638] transition group-hover:text-[#568568]">
                      {property.title}
                    </h3>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E3E3D9] pt-4">
                      <div>
                        <p className="text-xs text-[#78847C]">
                          Asking price
                        </p>
                        <p className="mt-1 text-lg font-bold text-[#244638]">
                          {property.price}
                        </p>
                      </div>

                      <div className="rounded-lg bg-[#E8F0E9] px-3 py-2 text-sm font-semibold text-[#355D49]">
                        {property.area}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between text-sm font-semibold text-[#244638]">
                      View details
                      <ArrowUpRight
                        size={18}
                        className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Locations */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
              Find your location
            </p>
            <h2 className="text-3xl font-bold text-[#244638] sm:text-4xl">
              Explore popular locations
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#78847C]">
              Discover land opportunities in some of Nepal's
              popular destinations.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popularLocations.map((location) => (
              <Link
                key={location.name}
                href={`/properties?location=${encodeURIComponent(location.name)}`}
                className="group relative h-72 overflow-hidden rounded-2xl"
              >
                <Image
                  src={location.image}
                  alt={location.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#193629]/90 via-[#193629]/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {location.name}
                    </h3>
                    <p className="mt-1 text-sm text-white/75">
                      {location.listings}
                    </p>
                  </div>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition group-hover:bg-[#CBA477]">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why JaggaPoint */}
      <section className="bg-[#E8F0E9] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#B88755]">
              Why JaggaPoint
            </p>
            <h2 className="text-3xl font-bold text-[#244638] sm:text-4xl">
              Making land discovery simpler
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#78847C]">
              A convenient place to explore land listings and
              connect with potential buyers and sellers.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-[#DDE7D9] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#E8F0E9] text-[#355D49]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#244638]">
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
      </section>

      {/* Seller CTA */}
      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#244638] px-7 py-14 sm:px-12 lg:px-16 lg:py-16">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-5 -top-20 h-60 w-60 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#CBA477]">
                Have land to sell?
              </p>

              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                Your land deserves the right buyers.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75">
                List your land on JaggaPoint and make it
                easier for interested buyers to discover
                your property.
              </p>
            </div>

            <Link
              href="/sell"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#CBA477] px-7 py-4 text-sm font-bold text-[#193629] transition hover:bg-[#F1E7D9]"
            >
              List your land
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}