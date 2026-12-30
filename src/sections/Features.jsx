import Icon from "../components/Icons";
import { Card, Section } from "../components/UI";

const Globe = () => (
  <svg viewBox="0 0 200 200" className="mx-auto h-48 text-brand/60" fill="none" stroke="currentColor">
    <circle cx="100" cy="100" r="80" />
    {[15, 35, 55, 75].map((r) => (
      <g key={r}>
        <ellipse cx="100" cy="100" rx={r} ry="80" />
        <ellipse cx="100" cy="100" rx="80" ry={r} />
      </g>
    ))}
  </svg>
);

const Rings = () => (
  <div className="mx-auto grid h-48 place-items-center bg-[repeating-radial-gradient(circle,transparent_0_7px,rgba(255,255,255,.12)_7px_8px)] [mask-image:radial-gradient(circle,black_30%,transparent_70%)]">
    <span className="grid size-20 place-items-center rounded-full bg-gradient-to-b from-amber-700 to-stone-900">
      <Icon name="logo" className="size-9" />
    </span>
  </div>
);

// [column, row, icon]: meelaha aan icon lahayn waa sanduuqyo madhan
const tiles = [
  [1, 0], [3, 0], [2, 1, "figma"], [4, 1, "ts"], [1, 2, "wind"], [3, 2, "react"],
  [0, 3], [2, 3, "shadcn"], [4, 3], [1, 4], [3, 4],
];

const Stack = () => (
  <div className="relative mx-auto h-48 w-[272px]">
    {tiles.map(([x, y, icon]) => (
      <span
        key={`${x}-${y}`}
        style={{ left: x * 56, top: y * 34 }}
        className={`absolute grid size-12 place-items-center rounded-lg border border-white/5 ${icon ? "bg-white/5 text-orange-100 shadow-[0_0_28px_-6px_#e8964a]" : "bg-white/[0.02]"}`}
      >
        {icon && <Icon name={icon} className="size-5" />}
      </span>
    ))}
  </div>
);

const bubble = "rounded-md border border-white/10 bg-white/10 px-3 py-1.5";

const Chat = () => (
  <div className="flex h-48 flex-col justify-center text-xs">
    <p className={`${bubble} self-start`}>We need to update this heading before launch</p>
    <div className="ml-2 w-16">
      <Icon name="cursor" className="ml-auto size-4 -scale-x-100 fill-current text-brand" />
      <span className="rounded bg-[#FB923C] px-2 py-1 text-black shadow-[0_0_24px_#e8964a]">Sofia G.</span>
    </div>
    <p className={`${bubble} mt-5 self-end`}>Let me quickly jump into Sanity and fix it</p>
    <p className={`${bubble} mt-2 self-end`}>Done!</p>
    <div className="mr-20 self-end">
      <Icon name="cursor" className="size-4 fill-current text-white" />
      <span className="ml-2 rounded bg-white px-2 py-1 text-black">Erik D.</span>
    </div>
  </div>
);

const items = [
  { title: "100+ sections and components", text: "All the elements you need to build a modern, responsive, and accessible landing page.", Art: Globe, span: "md:col-span-6" },
  { title: "You’re in control", text: "This is not a component library. It's a collection of re-usable components that you can copy and paste into your apps.", Art: Rings, span: "md:col-span-6" },
  { title: "Fits right into your stack", text: "Built with modern web technologies and tools that fit right into any React project.\nNo bloat, no extra dependencies, no risk of conflicts.", Art: Stack, span: "md:col-span-7" },
  { title: "Data-agnostic", text: "All the data is separate from components so you can edit it in seconds or make it dynamic.\nEasily connect to a CMS of your choice.", Art: Chat, span: "md:col-span-5" },
];

export default function Features() {
  return (
    <Section id="features">
      <h2 className="mb-8 text-3xl md:text-4xl font-semibold">Build a better website, faster.</h2>
      <div className="grid md:grid-cols-12 gap-3">
        {items.map(({ title, text, Art, span }) => (
          <Card key={title} title={title} description={text} className={`bg-gradient-to-b from-transparent to-brand/5 ${span}`}>
            <Art />
          </Card>
        ))}
      </div>
    </Section>
  );
}