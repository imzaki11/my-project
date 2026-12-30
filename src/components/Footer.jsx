import { Logo } from "./Navbar";

const cols = { Product: ["Changelog", "Documentation"], Company: ["About", "Careers", "Blog"], Contact: ["Github", "Discord", "Twitter"] };

export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 py-10 text-sm">
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-8">
        <div className="col-span-2 sm:col-span-1"><Logo /></div>
        {Object.entries(cols).map(([h, l]) => (
          <ul key={h} className="space-y-3"><li className="font-medium">{h}</li>{l.map(x => <li key={x}><a href="#" className="text-zinc-400 hover:text-white">{x}</a></li>)}</ul>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-4 text-xs text-zinc-500">
        <p>© 2026 Mikołaj Dobrucki. All rights reserved</p><p className="flex gap-4"><a href="#">Privacy Policy</a><a href="#">Terms of service</a></p>
      </div>
    </footer>
  );
}