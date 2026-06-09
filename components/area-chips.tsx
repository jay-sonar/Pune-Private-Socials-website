import { puneAreas } from "@/lib/utils";
export function AreaChips() { return <div className="flex flex-wrap gap-3">{puneAreas.map(area => <span key={area} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75">{area}</span>)}</div>; }
