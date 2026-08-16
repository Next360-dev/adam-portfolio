export default function Hero() {
  return (
    <section className="relative pt-24 md:pt-32 pb-24 px-4 overflow-hidden min-h-[90vh] flex flex-col items-center justify-center">
      {/* Intro Text */}
      <p className="text-center font-bold tracking-widest text-sm mb-8 uppercase animate-on-scroll-visible">
        Hi There, I&apos;m Adam
      </p>

      {/* Two Column Layout */}
      <div className="relative w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Column */}
        <div className="flex flex-col items-center lg:items-start z-10 order-2 lg:order-1">
          <h1 className="text-[14vw] lg:text-[11vw] leading-[0.85] font-[family-name:var(--font-anton)] font-black text-center lg:text-left tracking-wide z-0 uppercase text-[#0e4c3a]">
            Front <span className="text-stroke-primary">End</span>
          </h1>
          <div className="flex items-center justify-center lg:justify-start gap-4 mt-4 w-full">
            <h1 className="text-[14vw] lg:text-[11vw] leading-[0.85] font-[family-name:var(--font-anton)] font-black text-center lg:text-left tracking-wide uppercase text-[#0e4c3a]">
              Developer
            </h1>
            <span className="hidden lg:block text-[8vw] font-black text-[#0e4c3a] opacity-50">{'{}'}</span>
          </div>
          <p className="mt-8 max-w-md text-center lg:text-left text-xs font-bold tracking-widest text-[#4a4a4a]">
            I AM A CREATIVE FRONT-END DEVELOPER WITH A STRONG FOCUS ON MOTION AND INTERACTION.
          </p>
        </div>

        {/* Image Column */}
        <div className="relative z-0 flex justify-center lg:justify-end order-1 lg:order-2">
          <div className="w-64 md:w-80 lg:w-96 aspect-[3/4]">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop"
              alt="Adam Portrait"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
