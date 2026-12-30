import Icon from "../components/Icons";
import { Section, Title } from "../components/UI";

const items = [
  ["access", "Accessibility first", "Fully WCAG 2.0 compliant, made with best a11y practices"],
  ["device", "Responsive design", "Looks and works great on any device and screen size"],
  ["theme", "Light and dark mode", "Seamless switching between color schemes, 6 themes included"],
  ["custom", "Easy to customize", "Flexible options to match your product or brand"],
  ["speed", "Top-level performance", "Made for lightning-fast load times and smooth interactions"],
  ["rocket", "Production ready", "Thoroughly tested and launch-prepared"],
  ["lang", "Made for localisation", "Easy to implement support for multiple languages and regions"],
  ["edit", "CMS friendly", "Built to work with any headless content management system"],
];

export default function Benefits() {
  return (
    <>
      <Section>
        <Title>
          Everything you need.
          <br />
          Nothing you don’t.
        </Title>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map(([icon, title, text]) => (
            <div key={title}>
              <h3 className="flex items-center gap-2 text-sm font-medium">
                <Icon name={icon} />
                {title}
              </h3>
              <p className="mt-2 text-sm text-zinc-500">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="text-center">
        <Title>
          Quality you can trust.
          <br />
          And build on.
        </Title>
        <p className="mx-auto mt-6 max-w-sm text-zinc-400">
          You can trust that all of the designs are taking the full advantage of newest Figma’s features and that code is written following best practices out there.
        </p>
        <div className="relative mt-10 h-64 overflow-hidden [mask-image:linear-gradient(black_40%,transparent)]">
          <div className="absolute left-1/2 top-10 aspect-square w-[min(100%,40rem)] -translate-x-1/2 rounded-full border-t-2 border-orange-200 bg-bg shadow-[0_-10px_60px_rgba(232,150,74,.6),inset_0_30px_60px_rgba(232,150,74,.6)]" />
        </div>
      </Section>
    </>
  );
}