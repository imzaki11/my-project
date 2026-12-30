import { Button } from "../components/UI";

export default function CTA() {
  return (
    <section className="bg-[radial-gradient(ellipse_at_bottom,rgba(232,150,74,.4),transparent_65%)] px-5 py-28 text-center">
      <h2 className="text-4xl md:text-5xl font-semibold">Start building</h2>
      <div className="mt-8 flex justify-center gap-3">
        <Button>Get started</Button>
        <Button variant="dark">Github</Button>
      </div>
    </section>
  );
}
