import { useState } from "react";
import olivia from "../assets/olivia.svg";
import jackson from "../assets/jackson.svg";
import isabella from "../assets/isabella.svg";
import william from "../assets/william.svg";
import sofia from "../assets/sofia.svg";

const stats = [
  ["Total Revenue", "$45,231.89", "+20.1% from last month", "M12 2v20M17 6H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"],
  ["Subscriptions", "+2350", "+180.1% from last month", "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 3a4 4 0 100 8 4 4 0 000-8M22 21v-2a4 4 0 00-3-4M16 3a4 4 0 010 8"],
  ["Sales", "+12,234", "+19% from last month", "M2 5h20v14H2zM2 10h20"],
  ["Active Now", "+573", "+201 since last hour", "M22 12h-4l-3 9L9 3l-3 9H2"],
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const values = [4700, 3400, 4100, 2800, 3300, 4400, 5200, 1900, 2900, 1700, 2400, 2800];

const sales = [
  [olivia, "Olivia Martin", "olivia.martin@email.com", "+$1,999.00"],
  [jackson, "Jackson Lee", "jackson.lee@email.com", "+$39.00"],
  [isabella, "Isabella Nguyen", "isabella.nguyen@email.com", "+$299.00"],
  [william, "William Kim", "will@email.com", "+$99.00"],
  [sofia, "Sofia Davis", "sofia.davis@email.com", "+$39.00"],
];

const line = "border border-zinc-800 rounded-md";

function ProfileIcon() {
  return (
    <svg viewBox="0 0 32 32" className="size-6 rounded-full bg-white" aria-label="Profile">
      <path d="M7 24Q4 5 17 5Q28 6 26 20L21 22V14Q16 15 13 10Q11 15 10 16V23Z" fill="#09090B" />
      <path d="M8 32Q10 23 16 23Q23 23 25 32Z" fill="#09090B" />
      <circle cx="14" cy="17" r="1" fill="#09090B" />
      <circle cx="19" cy="17" r="1" fill="#09090B" />
    </svg>
  );
}

export default function Dashboard() {
  const [date, setDate] = useState("");

  return (
    <div className="bg-[#09090B] text-xs text-white">
      <header className="flex flex-wrap items-center gap-5 border-b border-zinc-800 p-3">
        <div className={`${line} flex w-36 items-center gap-2 whitespace-nowrap px-2 py-1`}>
          <img src={sofia} alt="" className="size-4 rounded-full object-cover" />
          Alicia Koch <span className="ml-auto text-zinc-500">⇅</span>
        </div>
        <nav className="flex gap-4 text-zinc-400">
          <span className="text-white">Overview</span>
          <span>Customers</span>
          <span>Products</span>
          <span>Settings</span>
        </nav>
        <input placeholder="Search..." className={`${line} w-44 bg-transparent px-2 py-1 md:ml-auto`} />
        <ProfileIcon />
      </header>

      <div className="space-y-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Dashboard</h2>
          <div className="flex flex-wrap gap-2">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-label="Taariikh"
              className={`${line} bg-transparent px-3 py-1 dark:[color-scheme:dark]`}
            />
            <button className="rounded-md bg-zinc-100 px-3 py-1 font-medium text-black">Download</button>
          </div>
        </div>

        <div className="flex w-fit max-w-full overflow-x-auto rounded-md bg-zinc-800 p-1 text-zinc-500">
          {["Overview", "Analytics", "Reports", "Notifications"].map((tab, i) => (
            <span key={tab} className={`rounded px-2 py-0.5 ${i === 0 ? "bg-black text-white" : ""}`}>{tab}</span>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([title, value, note, path]) => (
            <div key={title} className={`${line} p-3`}>
              <div className="flex justify-between">
                {title}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3 text-zinc-500">
                  <path d={path} />
                </svg>
              </div>
              <p className="mt-2 text-lg font-bold">{value}</p>
              <p className="text-[10px] text-zinc-500">{note}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-3 lg:grid-cols-7">
          <div className={`${line} p-3 lg:col-span-4`}>
            <h3 className="mb-4 font-semibold">Overview</h3>
            <div className="flex h-44 gap-2">
              <div className="flex flex-col justify-between pb-5 text-[10px] text-zinc-500">
                {["$6000", "$4500", "$3000", "$1500", "$0"].map((v) => <span key={v}>{v}</span>)}
              </div>
              {months.map((month, i) => (
                <div key={month} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <div className="w-full rounded-t-sm bg-gradient-to-b from-zinc-300 to-zinc-600" style={{ height: `${(values[i] / 6000) * 85}%` }} />
                  <span className="text-[10px] text-zinc-500">{month}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`${line} p-3 lg:col-span-3`}>
            <h3 className="font-semibold">Recent Sales</h3>
            <p className="mb-3 text-zinc-500">You made 265 sales this month.</p>
            <ul className="space-y-3">
              {sales.map(([image, name, email, amount]) => (
                <li key={email} className="flex items-center gap-3">
                  <img src={image} alt={name} className="size-7 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <p>{name}</p>
                    <p className="truncate text-zinc-500">{email}</p>
                  </div>
                  <span>{amount}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}