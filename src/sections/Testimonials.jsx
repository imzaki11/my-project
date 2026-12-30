import avatar from "../assets/Avatar.png";

const people = [
  ["Fabrizio Fernandez", "fab3304", "Testing out @launchui's responsive design. That's the template we've all been waiting for. My mobile-first heart is doing a happy dance."],
  ["Felix Beaumont", "felixbs", "Digging into @launchui. Those shadows are giving me serious design envy."],
  ["Esme Rothschild", "EsmeRothArt", "@launchui is siiiick. That globe graphic though. Makes me feel like I'm building websites for a movie."],
  ["Darius Flynn", "flynnn", "Exploring @launchui's sleek UI. It's like a dark mode enthusiast's playground."],
  ["Kai Nakamura", "KaiNakWaves", "Just made my first website with @launchui. The flexibility is speaking my language. No drama, just seamless integration."],
];

// @launchui ka dhig midab orange
const highlight = (text) =>
  text.split("@launchui").flatMap((part, i) =>
    i === 0 ? [part] : [<span key={i} className="text-amber-500">@launchui</span>, part]
  );

function Row({ list, reverse = false }) {
  return (
    <div className={`marquee flex w-max ${reverse ? "[animation-direction:reverse]" : ""}`}>
      {[...list, ...list].map(([name, handle, quote], i) => (
        <article key={i} className="mr-4 w-80 shrink-0 rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
          <div className="flex items-center gap-3">
            <img src={avatar} alt={name} className="size-10 shrink-0 rounded-full bg-zinc-200 object-cover" />
            <div className="text-sm">
              <p className="font-semibold text-white">{name}</p>
              <p className="text-zinc-500">@{handle}</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-zinc-400">{highlight(quote)}</p>
        </article>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-[#09090B] py-20 text-center">
      <h2 className="px-6 text-3xl font-semibold leading-tight text-white md:text-5xl">
        Loved by designers and
        <br />
        developers across the planet
      </h2>
      <p className="mt-6 px-6 text-zinc-400">Here’s what people are saying about Launch UI</p>

      <div className="mt-12 space-y-4 overflow-hidden text-left [mask-image:linear-gradient(90deg,transparent,black_20%,black_80%,transparent)]">
        <Row list={people} />
        <Row list={[...people.slice(2), ...people.slice(0, 2)]} reverse />
      </div>
    </section>
  );
}