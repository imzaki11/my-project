import { useState } from "react";
import Icon from "./Icons";
import { Button } from "./UI";
import ThemeToggle from "./ThemeToggle";

export const Logo = () => <a href="#" className="flex items-center gap-2 font-semibold"><Icon name="logo" className="size-5" />Launch UI</a>;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [["Getting started", "#features", true], ["Components", "#showcase", true], ["Documentation", "#faq"]];
  const items = links.map(([t, href, drop]) => (
    <a key={t} href={href} onClick={() => setOpen(false)} className="flex items-center gap-1 text-sm text-zinc-300 hover:text-white">{t}{drop && <Icon name="chevron" className="size-3" />}</a>
  ));
  return (
    <header className="sticky top-0 z-20 bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center gap-8 px-5 py-4">
        <Logo />
        <div className="hidden md:flex gap-8">{items}</div>
        <div className="ml-auto hidden md:flex items-center gap-6 text-sm">Sign in<Button>Get started</Button></div>
        <ThemeToggle className="ml-auto md:ml-0" />
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><Icon name={open ? "close" : "menu"} className="size-6" /></button>
      </nav>
      {open && <div className="md:hidden flex flex-col gap-4 px-5 pb-5">{items}<Button>Get started</Button></div>}
    </header>
  );
}