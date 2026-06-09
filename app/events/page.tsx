export const dynamic = "force-dynamic";

import { Search, SlidersHorizontal } from "lucide-react";
import type { Prisma } from "@prisma/client";
import { EventCard } from "@/components/event-card";
import { prisma } from "@/lib/prisma";
import { puneAreas } from "@/lib/utils";

type EventsSearchParams = {
  q?: string;
  area?: string;
  type?: string;
  budget?: string;
  date?: string;
};

function dateFilter(value?: string) {
  const now = new Date();
  if (value === "today") {
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    return { gte: now, lte: end };
  }
  if (value === "weekend") {
    const start = new Date(now);
    const day = start.getDay();
    const daysUntilSaturday = (6 - day + 7) % 7;
    start.setDate(start.getDate() + daysUntilSaturday);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(start.getDate() + 1);
    end.setHours(23, 59, 59, 999);
    return { gte: start, lte: end };
  }
  if (value === "month") {
    const end = new Date(now);
    end.setDate(end.getDate() + 30);
    return { gte: now, lte: end };
  }
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  return { gte: startOfToday };
}

export default async function EventsPage({ searchParams }: { searchParams: EventsSearchParams }) {
  const filters = searchParams;
  const where: Prisma.EventWhereInput = {
    status: "APPROVED",
    dateTime: dateFilter(filters.date)
  };

  if (filters.q) {
    where.OR = [
      { title: { contains: filters.q, mode: "insensitive" } },
      { vibe: { contains: filters.q, mode: "insensitive" } },
      { partyType: { contains: filters.q, mode: "insensitive" } },
      { area: { contains: filters.q, mode: "insensitive" } }
    ];
  }

  if (filters.area) where.area = filters.area;
  if (filters.type) where.partyType = { contains: filters.type, mode: "insensitive" };
  if (filters.budget) where.price = { lte: Number(filters.budget) };

  const events = await prisma.event.findMany({ where, orderBy: { dateTime: "asc" } });

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-mint">Pune-only discovery</p>
          <h1 className="mt-3 text-4xl font-black md:text-5xl">Find your next private social</h1>
          <p className="mt-3 max-w-2xl text-white/65">
            Search by vibe, area, budget, and date. Exact locations stay private until the host approves you.
          </p>
        </div>
        <div className="glass rounded-2xl p-5">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white/75">
            <SlidersHorizontal className="h-4 w-4 text-neon" />
            Smart filters
          </div>
          <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className="relative sm:col-span-2 lg:col-span-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
              <input className="input pl-10" name="q" placeholder="Search house, rooftop, Bollywood..." defaultValue={filters.q ?? ""} />
            </label>
            <select className="input" name="area" defaultValue={filters.area ?? ""}>
              <option value="">All Pune areas</option>
              {puneAreas.map(area => <option key={area}>{area}</option>)}
            </select>
            <select className="input" name="date" defaultValue={filters.date ?? ""}>
              <option value="">Any date</option>
              <option value="today">Today</option>
              <option value="weekend">This weekend</option>
              <option value="month">Next 30 days</option>
            </select>
            <select className="input" name="budget" defaultValue={filters.budget ?? ""}>
              <option value="">Any budget</option>
              <option value="500">Under Rs 500</option>
              <option value="800">Under Rs 800</option>
              <option value="1000">Under Rs 1000</option>
            </select>
            <input className="input lg:col-span-2" name="type" placeholder="Party type" defaultValue={filters.type ?? ""} />
            <button className="rounded-xl bg-neon px-5 py-3 text-sm font-semibold shadow-glow">Apply filters</button>
          </form>
        </div>
      </div>

      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-sm text-white/60">{events.length} approved private socials found</p>
        <p className="text-sm text-white/60">Location shared after approval</p>
      </div>

      {events.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map(event => <EventCard event={event} key={event.id} />)}
        </div>
      ) : (
        <div className="glass rounded-2xl p-10 text-center">
          <h2 className="text-2xl font-bold">No approved socials match this filter</h2>
          <p className="mt-2 text-white/60">Try a different area, budget, or date range.</p>
        </div>
      )}
    </main>
  );
}
