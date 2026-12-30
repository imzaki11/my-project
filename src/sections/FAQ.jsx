import Icon from "../components/Icons";
import { Section, Title } from "../components/UI";

const faqs = [
  ["Is Launch UI easy to customise?", "Yes. Colors, fonts and content can all be changed."],
  ["Is Launch UI optimized for search engines?", "Add your own titles, meta tags and server rendering for best results."],
  ["How does Launch UI compare to no-code tools?", "You own the code and can change anything."],
  ["Why not just coding a website yourself?", "Ready-made sections save you time."],
  ["Can I get a refund if I don't like it?", "Add your refund policy here."],
  ["What features will be added in the future?", "Add your roadmap here."],
];

export default function FAQ() {
  return (
    <Section id="faq" className="!max-w-2xl">
      <Title>Questions and Answers</Title>
      <div className="mt-10">
        {faqs.map(([question, answer]) => (
          <details key={question} className="group border-b border-white/10">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium">
              {question}
              <Icon name="chevron" className="size-4 shrink-0 group-open:rotate-180" />
            </summary>
            <p className="pb-4 text-sm text-zinc-400">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
