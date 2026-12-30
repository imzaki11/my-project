const variants = {
  light: "bg-gradient-to-b from-white to-zinc-300 text-black hover:opacity-90",
  dark: "bg-white/5 border border-white/10 hover:bg-white/10",
  ghost: "hover:bg-white/10",
};
const sizes = { sm: "px-3 py-1 text-xs", md: "px-4 py-2 text-sm", icon: "p-2" };

export function Button({ variant = "light", size = "md", className = "", ...props }) {
  return <button type="button" className={`rounded-md font-medium cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`} {...props} />;
}

export function Section({ children, className = "", id }) {
  return <section id={id} className={`mx-auto max-w-6xl px-5 py-16 md:py-24 ${className}`}>{children}</section>;
}

export function Title({ children }) {
  return <h2 className="text-center text-3xl md:text-5xl font-semibold leading-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">{children}</h2>;
}

export function Card({ title, description, children, className = "" }) {
  return (
    <div className={`rounded-xl border border-white/10 bg-white/[0.02] p-5 ${className}`}>
      {title && <h3 className="text-xl font-medium">{title}</h3>}
      {description && <p className="mt-2 mb-6 whitespace-pre-line text-sm text-zinc-400">{description}</p>}
      {children}
    </div>
  );
}