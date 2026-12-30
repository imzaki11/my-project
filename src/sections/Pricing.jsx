import Icon from "../components/Icons";
import { Button, Card, Section, Title } from "../components/UI";

const plans = [
  {
    name: "Free",
    text: "For everyone starting out on a website for their big idea",
    note: ["free", "for everyone"],
    button: "Get started for free",
    list: ["9 landing page sections", "36 components", "5 custom animations"],
    glow: "",
  },
  {
    name: "Pro",
    text: "For early-stage founders, solopreneurs and indie devs",
    note: ["one-time payment", "plus local taxes"],
    button: "Get all-access",
    list: ["66 landing page sections", "126 components", "16 illustrations", "15 custom animations"],
    glow: "from-brand/25",
  },
  {
    name: "Team",
    text: "For teams and agencies working on cool products together",
    note: ["one-time payment", "plus local taxes"],
    button: "Get all-access for your team",
    list: ["All the templates, components and sections available for your entire team"],
    glow: "from-white/15",
  },
];

export default function Pricing() {
  return (
    <Section>
      <Title>Build your dream landing page, today.</Title>
      <p className="mx-auto mt-5 mb-12 max-w-sm text-center text-zinc-400">
        Get lifetime access to all the components. No recurring fees. Just simple, transparent pricing.
      </p>

      <div className="grid md:grid-cols-3 gap-3">
        {plans.map(({ name, text, note, button, list, glow }) => (
          <Card key={name} className={`bg-gradient-to-b ${glow} to-40% to-transparent`}>
            <h3 className="flex items-center gap-2 font-medium">
              {name !== "Free" && <Icon name="user" />}
              {name}
            </h3>
            <p className="mt-1 min-h-12 text-sm text-zinc-400">{text}</p>

            <div className="my-5 flex items-end gap-2">
              <span>$</span>
              <span className="text-5xl font-semibold">0</span>
              <span className="text-xs text-zinc-400">
                {note[0]}
                <br />
                {note[1]}
              </span>
            </div>

            <Button variant={name === "Pro" ? "light" : "dark"} className="w-full">{button}</Button>
            <p className="mt-4 border-b border-white/10 pb-4 text-sm text-zinc-400">Free and open-source forever</p>

            <ul className="mt-4 space-y-2 text-sm">
              {list.map((item) => (
                <li key={item} className="flex gap-2">
                  <Icon name="check" className="size-4 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}