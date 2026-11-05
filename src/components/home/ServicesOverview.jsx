import { SERVICES } from "@/lib/siteData";
import ServiceCard from "@/components/ui/ServiceCard";

export default function ServicesOverview() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
            What we do
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none lg:text-5xl">
            Services
          </h2>
          <p className="mt-4 text-muted-foreground">
            Six ways we give your brand a fighting chance — pick one, or take the lot.
          </p>
        </div>

        <div className="mt-16 grid gap-x-6 gap-y-16 sm:grid-cols-1 lg:grid-cols-2">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}