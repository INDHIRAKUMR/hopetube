const capabilities = [
  {
    number: "01",
    title: "Digital experiences",
    description:
      "Distinctive websites and digital products, engineered around the way your business works.",
  },
  {
    number: "02",
    title: "Intelligence & automation",
    description:
      "AI-powered workflows and connected systems that reduce friction and expand what teams can do.",
  },
  {
    number: "03",
    title: "Digital growth systems",
    description:
      "Technical foundations, search visibility and useful analytics built to support sustainable growth.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-6 sm:px-10 lg:px-16">
        <a
          aria-label="DOFACLE home"
          className="text-[1.35rem] font-black tracking-[-0.08em]"
          href="#home"
        >
          DOFACLE<span className="text-[#789b27]">.</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-9 text-sm text-[#555b51] md:flex">
          <a className="transition-colors hover:text-black" href="#capabilities">What we do</a>
          <a className="transition-colors hover:text-black" href="#approach">Our approach</a>
          <a className="transition-colors hover:text-black" href="#contact">Contact</a>
        </nav>
        <a
          className="rounded-full border border-[#252a22] px-5 py-3 text-xs font-semibold transition-colors hover:bg-[#252a22] hover:text-white"
          href="mailto:hello@dofacle.com"
        >
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section id="home" className="mx-auto grid min-h-[690px] max-w-[1440px] items-center gap-14 px-6 pb-24 pt-20 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-16 lg:py-28">
        <div className="relative z-10">
          <p className="mb-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#68705f]">
            <span className="h-px w-8 bg-[#789b27]" />
            Independent digital engineering
          </p>
          <h1 className="max-w-[850px] text-[clamp(3.5rem,8vw,7.6rem)] font-semibold leading-[0.91] tracking-[-0.085em]">
            Make your next move <span className="text-[#829d46]">intelligent.</span>
          </h1>
          <p className="mt-9 max-w-[540px] text-base leading-8 text-[#64695f] sm:text-lg">
            We engineer digital experiences that make businesses more intelligent,
            capable and competitive — from thoughtful web products to connected
            AI-powered systems.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a className="rounded-full bg-[#22291e] px-7 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-1" href="#contact">
              Discuss a project <span aria-hidden="true">↗</span>
            </a>
            <a className="px-2 py-3 text-sm font-semibold text-[#33392f] underline decoration-[#a9b68c] underline-offset-8" href="#capabilities">
              Explore our capabilities
            </a>
          </div>
        </div>

        <div aria-label="Abstract visual representing connected digital systems" className="relative mx-auto aspect-square w-full max-w-[510px]">
          <div className="absolute inset-[8%] rounded-[2.5rem] border border-[#d9ddce] bg-[#eceee5]" />
          <div className="absolute left-[17%] top-[15%] h-[68%] w-[68%] rotate-[-12deg] rounded-[2rem] border border-[#c8d0b8] bg-[#dfe6d2]" />
          <div className="absolute left-[25%] top-[24%] flex h-[52%] w-[52%] rotate-[8deg] items-center justify-center rounded-[1.7rem] bg-[#263321] shadow-[0_30px_70px_rgba(31,43,25,0.18)]">
            <div className="text-center text-white">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/25 text-3xl font-light">D</div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#c8e98b]">Think forward</p>
            </div>
          </div>
          <div className="absolute right-[4%] top-[17%] rounded-full border border-[#d6dacd] bg-white px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#58624c] shadow-sm">Human × Technology</div>
          <div className="absolute bottom-[12%] left-[1%] rounded-full bg-[#c5e66f] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.13em] text-[#29351e] shadow-sm">Engineered to evolve</div>
          <div className="absolute bottom-[7%] right-[10%] h-3 w-3 rounded-full bg-[#8ca84f]" />
        </div>
      </section>

      <section className="border-y border-[#dedfd7] bg-[#eeefe9]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-6 py-8 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-16">
          <p className="max-w-[620px] text-sm leading-7 text-[#62675e]">
            Technology should do more than keep up. It should open up better ways
            to think, build and move forward.
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#747b6b]">Clarity / Capability / Momentum</p>
        </div>
      </section>

      <section id="capabilities" className="mx-auto max-w-[1440px] px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
        <div className="mb-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#788b52]">What we bring together</p>
          <h2 className="max-w-[780px] text-4xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-6xl">
            From complex challenges to <span className="text-[#829d46]">useful progress.</span>
          </h2>
        </div>
        <div className="grid border-t border-[#d9dbd2] md:grid-cols-3">
          {capabilities.map((item) => (
            <article key={item.number} className="border-b border-[#d9dbd2] py-8 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0">
              <p className="mb-14 text-xs font-semibold tracking-[0.16em] text-[#89917d]">{item.number}</p>
              <h3 className="mb-4 text-2xl font-semibold tracking-[-0.04em]">{item.title}</h3>
              <p className="max-w-[330px] text-sm leading-7 text-[#686d64]">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="approach" className="bg-[#252e22] text-[#f5f6ef]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-24 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-16 lg:py-32">
          <div>
            <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c1df83]">A considered approach</p>
            <h2 className="max-w-[520px] text-5xl font-semibold leading-[1.02] tracking-[-0.065em] sm:text-6xl">Good technology starts with the right question.</h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="max-w-[570px] text-base leading-8 text-[#c3c9bc]">
              We begin by understanding the real challenge, then shape a clear
              direction before engineering the right solution. No unnecessary
              complexity. No technology for technology’s sake.
            </p>
            <a className="mt-9 w-fit border-b border-[#c1df83] pb-2 text-sm font-semibold text-[#d8edaa]" href="#contact">
              Tell us what you’re working towards <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-[1440px] px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
        <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#788b52]">The next step starts here</p>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-[780px] text-5xl font-semibold leading-[0.98] tracking-[-0.07em] sm:text-7xl">Have a challenge worth solving?</h2>
          <a className="w-fit rounded-full bg-[#c5e66f] px-8 py-5 text-sm font-bold text-[#26311e] transition-transform hover:-translate-y-1" href="mailto:hello@dofacle.com?subject=Project%20enquiry">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="mt-10 text-sm text-[#74796f]">For project enquiries: hello@dofacle.com</p>
      </section>

      <footer className="border-t border-[#dedfd7]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-8 text-xs text-[#777c72] sm:px-10 md:flex-row md:items-center md:justify-between lg:px-16">
          <span className="font-black tracking-[-0.06em] text-[#252a22]">DOFACLE.</span>
          <span>Digital engineering for what’s next.</span>
          <span>© {new Date().getFullYear()} DOFACLE. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}
