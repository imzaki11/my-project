import { useState } from "react";
import Icon from "../components/Icons";
import Dashboard from "../components/Dashboard";
import { Section, Title } from "../components/UI";

const steps = [
  ["custom", "Choose your sections", "Choose among 100+ components to build a landing page suited to the needs of your product."],
  ["edit", "Add your content", "Fill the blanks with screenshots, videos, and other content featuring your product."],
  ["theme", "Customize", "Make design yours in no time by changing the variables that control colors, typography, and other styles."],
];

export default function Showcase() {
  const [active, setActive] = useState(0);

  return (
    <Section id="showcase">
      <Title>Make the right impression</Title>
      <p className="mx-auto mt-5 mb-12 max-w-md text-center text-zinc-400">
        Launch UI makes it easy to build an unforgettable website that resonates with professional design-centric audiences.
      </p>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="space-y-2">
          {steps.map(([icon, title, text], i) => (
            <button
              key={title}
              onClick={() => setActive(i)}
              className={`flex w-full gap-3 rounded-lg p-3 text-left cursor-pointer ${active === i ? "bg-white/10" : ""}`}
            >
              <Icon name={icon} className="size-4 shrink-0" />
              <span>
                <b className="block text-sm font-medium">{title}</b>
                <span className="text-sm text-zinc-500">{text}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="lg:col-span-2">
          <Dashboard />
        </div>
      </div>
    </Section>
  );
}