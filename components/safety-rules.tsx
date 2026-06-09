import { ShieldAlert } from "lucide-react";
const rules = ["18+ only", "No illegal activities", "Respect host rules", "No address sharing", "No screenshots", "Entry only after approval", "Verified guests only", "Host has final approval rights"];
export function SafetyRules() { return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{rules.map(rule => <div className="glass flex items-center gap-3 rounded-2xl p-4" key={rule}><ShieldAlert className="h-5 w-5 text-mint" /><span className="text-sm text-white/80">{rule}</span></div>)}</div>; }
