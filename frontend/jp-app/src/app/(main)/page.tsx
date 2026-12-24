import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  Handshake,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
  Zap,
} from "lucide-react";

const landListings = [
  {
    id: 1,
    title: "Residential Land – Itahari",
    location: "Itahari, Sunsari, Koshi",
    price: "85,00,000",
    area: "10 Aana",
    feature: "Road Access",
    status: "Available",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    title: "Prime Land – Dharan",
    location: "Dharan, Sunsari",
    price: "1,20,00,000",
    area: "12 Aana",
    feature: "Road Access",
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    title: "Agricultural Land – Chitwan",
    location: "Bharatpur, Chitwan",
    price: "65,00,000",
    area: "8 Ropani",
    feature: "Irrigation",
    status: "Available",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    title: "Land Plot – Pokhara",
    location: "Pokhara, Kaski",
    price: "2,50,00,000",
    area: "15 Aana",
    feature: "Road Access",
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85",
  },
];

const popularLocations = [
  "Kathmandu",
  "Lalitpur",
  "Bhaktapur",
  "Pokhara",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F3EC] text-[#244638]">
      {/* Hero Section */}
      <section className="relative isolate min-h-[480px] overflow-hidden">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#F5F3EC] via-[#F5F3EC]/90 to-[#F5F3EC]/10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#244638]/10 to-transparent" />

        <div className="mx-auto flex min-h-[480px] max-w-[1440px] items-center px-5 py-16 sm:px-8 lg:px-12">
          <div className="w-full max-w-[720px]">
            <h1 className="max-w-[650px] text-4xl leading-[1.12] font-bold tracking-tight text-[#193629] sm:text-5xl lg:text-[62px]">
              Find the right{" "}
              <span className="font-serif italic text-[#B88755]">
                land
              </span>
              <br />
              for your future.
            </h1>

            <p className="mt-5 text-lg font-medium text-[#34443B] sm:text-xl">
              Discover verified land listings across Nepal.
            </p>

            {/* Search Bar */}
            <div className="mt-7 flex flex-col gap-2 rounded-2xl border border-[#E3E3D9] bg-white p-2 shadow-lg shadow-[#193629]/10 sm:flex-row sm:items-center sm:rounded-full">
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2">
                <MapPin className="h-5 w-5 shrink-0 text-[#244638]" />
                <input
                  type="text"
                  placeholder="Search location, district or municipality"
                  className="w-full min-w-0 bg-transparent text-sm text-[#34443B] outline-none placeholder:text-[#78847C]"
                />
              </div>

              <div className="hidden h-8 w-px bg-[#E3E3D9] sm:block" />

              <div className="flex items-center justify-between gap-3 border-t border-[#E3E3D9] px-3 py-3 sm:w-[150px] sm:border-t-0">
                <select
                  defaultValue="all"
                  className="w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-[#34443B] outline-none"
                >
                  <option value="all">Any Type</option>
                  <option value="residential">Residential</option>
                  <option value="agricultural">Agricultural</option>
                  <option value="commercial">Commercial</option>
                </select>
                <ChevronDown className="h-4 w-4 shrink-0 text-[#34443B]" />
              </div>

              <Link
                href="/properties"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#B88755] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#94683D] sm:rounded-full"
              >
                <Search className="h-5 w-5" />
                Search Land
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-[#193629]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 fill-[#244638] text-white" />
                Verified Listings
              </div>

              <span className="hidden h-6 w-px bg-[#78847C]/60 sm:block" />

              <div className="flex items-center gap-2">
                <Handshake className="h-6 w-6 text-[#244638]" />
                Trusted Sellers
              </div>

              <span className="hidden h-6 w-px bg-[#78847C]/60 sm:block" />

              <div className="flex items-center gap-2">
                <Zap className="h-6 w-6 fill-[#244638] text-[#244638]" />
                Easy Process
              </div>
            </div>
          </div>
        </div>

        {/* Hero Message */}
        <div className="absolute top-8 right-8 hidden rotate-[-5deg] text-right lg:block">
          <p className="font-serif text-3xl leading-tight font-medium italic text-[#193629]">
            Invest Today,
            <br />
            Grow Tomorrow
          </p>
          <div className="ml-auto mt-2 h-1 w-28 rotate-[-5deg] rounded-full bg-[#B88755]" />
        </div>
      </section>

      {/* Featured Listings */}
      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-1.5 rounded-full bg-[#B88755]" />

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#193629] sm:text-3xl">
                Featured Land Listings
              </h2>
              <p className="mt-0.5 text-sm text-[#34443B] sm:text-base">
                Handpicked lands just for you
              </p>
            </div>
          </div>

          <Link
            href="/properties"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#B88755] px-5 py-3 text-sm font-semibold text-[#94683D] transition-colors hover:bg-[#F1E7D9]"
          >
            View All Listings
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {landListings.map((land) => (
            <article
              key={land.id}
              className="group overflow-hidden rounded-xl border border-[#E3E3D9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Property Image */}
              <div className="relative h-[190px] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${land.image}')`,
                  }}
                />

                <span
                  className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-white ${land.status === "Available"
                      ? "bg-[#39815A]"
                      : "bg-[#B88755]"
                    }`}
                >
                  {land.status}
                </span>

                <button
                  type="button"
                  aria-label="Add to favorites"
                  className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#34443B] shadow-sm transition-colors hover:text-red-500"
                >
                  <Heart className="h-5 w-5" />
                </button>
              </div>

              {/* Property Details */}
              <div className="p-4">
                <h3 className="truncate text-base font-bold text-[#193629]">
                  {land.title}
                </h3>

                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#78847C]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#B88755]" />
                  <span className="truncate">
                    {land.location}
                  </span>
                </p>

                <p className="mt-3 text-xl font-bold tracking-tight text-[#193629]">
                  रू. {land.price}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#E3E3D9] pt-3 text-xs font-medium text-[#34443B]">
                  <span className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-[#568568]" />
                    {land.area}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#568568]" />
                    {land.feature}
                  </span>

                  <span className="flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4 fill-[#244638] text-white" />
                    Verified
                  </span>
                </div>

                <Link
                  href={`/properties/${land.id}`}
                  className="mt-4 flex items-center justify-between border-t border-[#E3E3D9] pt-3 text-sm font-semibold text-[#244638] transition-colors hover:text-[#B88755]"
                >
                  View Details
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Popular Locations */}
      <section className="mx-auto max-w-[1440px] px-5 pb-10 sm:px-8 lg:px-12">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-[#193629]">
              Explore Popular Locations
            </h2>
            <p className="mt-1 text-sm text-[#78847C]">
              Discover land opportunities across Nepal.
            </p>
          </div>

          <Link
            href="/properties"
            className="flex w-fit items-center gap-2 text-sm font-semibold text-[#94683D] hover:text-[#244638]"
          >
            Explore all locations
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {popularLocations.map((location) => (
            <Link
              key={location}
              href={`/properties?location=${encodeURIComponent(location)}`}
              className="group flex items-center justify-between rounded-xl border border-[#E3E3D9] bg-white px-4 py-4 transition-all hover:border-[#B88755] hover:bg-[#F1E7D9]/50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F0E9]">
                  <MapPin className="h-5 w-5 text-[#244638]" />
                </div>
                <span className="text-sm font-semibold text-[#34443B]">
                  {location}
                </span>
              </div>

              <ArrowUpRight className="h-4 w-4 text-[#78847C] transition-colors group-hover:text-[#B88755]" />
            </Link>
          ))}
        </div>
      </section>

      {/* Why JaggaPoint */}
      <section className="mx-auto max-w-[1440px] px-5 pb-10 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#E8F0E9] p-6 sm:grid-cols-3 sm:p-8">
          <div className="flex items-center gap-4 border-b border-[#244638]/20 pb-5 sm:border-r sm:border-b-0 sm:pb-0">
            <MapPin className="h-11 w-11 shrink-0 text-[#244638]" />
            <div>
              <h3 className="font-semibold text-[#193629]">
                Wide Coverage
              </h3>
              <p className="text-sm text-[#34443B]">
                Across Nepal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-b border-[#244638]/20 pb-5 sm:border-r sm:border-b-0 sm:pl-6 sm:pb-0">
            <ShieldCheck className="h-11 w-11 shrink-0 text-[#244638]" />
            <div>
              <h3 className="font-semibold text-[#193629]">
                Verified Listings
              </h3>
              <p className="text-sm text-[#34443B]">
                Reviewed properties
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:pl-6">
            <Handshake className="h-11 w-11 shrink-0 text-[#244638]" />
            <div>
              <h3 className="font-semibold text-[#193629]">
                Trusted Community
              </h3>
              <p className="text-sm text-[#34443B]">
                Buyers & Sellers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-[1440px] px-5 pb-10 sm:px-8 lg:px-12">
        <div className="relative flex flex-col items-center justify-between gap-5 overflow-hidden rounded-2xl bg-[#193629] px-7 py-8 sm:flex-row sm:px-10">
          <div className="absolute -right-10 -bottom-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-2 -bottom-32 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative">
            <p className="text-sm font-semibold tracking-wider text-[#CBA477] uppercase">
              Your next opportunity starts here
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Find land. Build your future.
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Explore land listings or publish your own property.
            </p>
          </div>

          <Link
            href="/properties"
            className="relative inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#CBA477] px-6 py-3.5 text-sm font-bold text-[#193629] transition-colors hover:bg-[#B88755]"
          >
            Start Your Journey
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}