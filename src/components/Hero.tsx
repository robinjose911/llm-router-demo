export function Hero() {
  return (
    <section className="relative overflow-hidden bg-grad-hero text-white">
      {/* Floating cyan orbs — pure decoration */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-12 -left-12 h-40 w-40 rounded-full bg-cyan-bright/30 blur-3xl animate-float"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 right-10 h-56 w-56 rounded-full bg-cyan/30 blur-3xl animate-float"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="relative mx-auto max-w-[1280px] px-6 py-12 sm:py-16">
        <h1 className="font-display font-extrabold tracking-tight text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
          Same prompt.{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(90deg, #00F0FF 0%, #E6F0FF 100%)",
            }}
          >
            Smarter routing.
          </span>
        </h1>
        <p className="mt-5 max-w-2xl font-sans text-lg text-white/85 leading-relaxed">
          Run any prompt against a premium model and an LLM Router Auto side-by-side.
        </p>
      </div>
    </section>
  );
}
