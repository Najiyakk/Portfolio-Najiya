function Hero() {
  return <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-[1fr_auto] md:px-10 md:py-28">
    <div><p className="mb-4 font-semibold uppercase tracking-[0.22em] text-[#0F6B62]">Hello, I’m</p><h1 className="text-5xl font-bold tracking-tight text-[#10181A] md:text-7xl">Najiya K K</h1><p className="mt-6 max-w-2xl text-xl leading-8 text-slate-600">B.Tech Information Technology student building practical software, machine-learning and cloud solutions.</p><div className="mt-8 flex flex-wrap gap-4"><a href="#projects" className="rounded-lg bg-[#0F6B62] px-5 py-3 font-semibold text-white transition hover:bg-[#0b554e]">View projects</a><a href="mailto:najiyakk11@gmail.com" className="rounded-lg border border-[#0F6B62] px-5 py-3 font-semibold text-[#0F6B62] transition hover:bg-[#e6f3f0]">Get in touch</a></div></div>
    <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-xl ring-4 ring-[#b9ddd7]"><img src="/profile.png" alt="Najiya K K" className="h-auto w-44 object-contain md:w-56" /></div>
  </section>
}
export default Hero;
