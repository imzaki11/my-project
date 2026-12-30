import Dashboard from "../components/Dashboard";
import Tools from "../components/Tools";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#09090B] px-6 pt-12 text-center">
      <div className="mx-auto mb-10 flex w-fit items-center gap-3 rounded-full border border-zinc-800 px-3 py-1 text-xs">
        <span className="text-zinc-400">New version of Launch UI is out!</span>
        <a href="#" className="font-medium text-white">Read more →</a>
      </div>

      <h1 className="mx-auto max-w-[900px] bg-gradient-to-br from-white via-zinc-200 to-zinc-500 bg-clip-text pb-3 text-4xl font-semibold leading-[1.1] tracking-tight text-transparent md:text-7xl">
        Give your big idea the website it deserves
      </h1>

      <p className="mx-auto mt-6 max-w-[380px] text-lg text-zinc-400">
        Landing page kit template with React, Shadcn/ui and Tailwind that you can copy/paste into your project.
      </p>

      <div className="mt-8 flex justify-center gap-3">
        <a href="#" className="rounded-md bg-zinc-100 px-4 py-2 font-medium text-black">Get started</a>
        <a href="https://github.com" className="rounded-md bg-zinc-800/70 px-4 py-2 font-medium text-white">Github</a>
      </div>

      <div className="relative mx-auto mt-24 max-w-[1124px]">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-3/4 -translate-x-1/2 rounded-[50%] bg-amber-600/40 blur-3xl" />
        <div className="relative overflow-hidden rounded-t-2xl border-4 border-b-0 border-zinc-800 bg-[#09090B] text-left">
          <Dashboard />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-[#09090B]/60 to-[#09090B]" />
        </div>
      </div>

      <Tools />
    </section>
  );
}