import { ComponentsShowcase } from "@/components/ComponentsShowcase";

export default function Home() {
  return (
    <>
      <section className="bg-black py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Coming soon
          </h1>
          <p className="mt-3 text-base text-white/70">
            We’re building something great. Check back soon.
          </p>
        </div>
      </section>
      <ComponentsShowcase />
    </>
  );
}
