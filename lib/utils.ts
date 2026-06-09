import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function formatDate(date: Date | string) { return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(date)); }
export const puneAreas = ["Koregaon Park", "Viman Nagar", "Baner", "Hinjewadi", "Kalyani Nagar", "Wakad", "Aundh", "Kothrud", "Magarpatta", "Hadapsar"];
