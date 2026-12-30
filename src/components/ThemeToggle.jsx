import { useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    setDark(next);
  };

  return (
    <button
  type="button"
  onClick={toggle}
  aria-label="Toggle theme"
  className="p-2 rounded-full hover:bg-gray-200 transition"
>
  {dark ? (
    <Sun size={22} />
  ) : (
    <Moon size={22} />
  )}
</button>
  );
}