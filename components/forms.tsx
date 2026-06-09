export function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="block"><span className="mb-2 block text-sm font-medium text-white/75">{label}</span>{children}</label>; }
export function FormCard({ children }: { children: React.ReactNode }) { return <div className="glass mx-auto max-w-2xl rounded-2xl p-6 shadow-glow">{children}</div>; }
