import figma from "../assets/figma.png";
import react from "../assets/react.png";
import typescript from "../assets/typescript.png";
import tailwind from "../assets/tailwind.png";

const tools = [
  ["Figma", "", figma],
  ["React.js", "18.3.1", react],
  ["Typescript", "5.6.2", typescript],
  ["Tailwind CSS", "3.4.11", tailwind],
];

export default function Tools() {
  return (
    <div className="py-14 text-center text-white">
      <p className="font-semibold">Built with the best tools</p>
      <ul className="mt-8 flex flex-wrap justify-center gap-10">
        {tools.map(([name, version, image]) => (
          <li key={name} className="flex items-center gap-2 font-medium">
            {image ? (
              <img src={image} alt="" className="size-6 object-contain" />
            ) : (
              <span className="size-6 rounded border border-dashed border-zinc-600" />
            )}
            {name}
            <span className="text-sm text-zinc-500">{version}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}