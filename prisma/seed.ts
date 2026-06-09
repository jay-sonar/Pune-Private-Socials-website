import { PrismaClient, Role, EventStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  const password = await bcrypt.hash("AdminJoy@12345", 12);
  const admin = await prisma.user.upsert({ where: { email: "admin@punesocials.com" }, update: {}, create: { name: "Pune Socials Admin", email: "admin@punesocials.com", password, phone: "9999999999", age: 25, gender: "Not specified", instagram: "@puneprivatesocials", area: "Koregaon Park", occupation: "Working", role: Role.ADMIN, isVerified: true } });
  const events = [
    ["seed-event-1", "Saturday House Social", "Baner", "Bollywood + Chill", "Invite Only", 25, 499, "A curated living-room social with music, conversation, and verified Pune guests."],
    ["seed-event-2", "Rooftop Weekend Party", "Viman Nagar", "Music + Games + Networking", "Verified Guests Only", 30, 699, "A premium rooftop evening for friendly introductions, games, and weekend music."],
    ["seed-event-3", "KP Private Mixer", "Koregaon Park", "Commercial + Social Night", "Invite Only", 40, 799, "An invite-led mixer for verified profiles around KP's social circle."],
    ["seed-event-4", "Farmhouse Night", "Hinjewadi Side", "DJ + Bonfire + Chill", "Approval Required", 50, 999, "A private farmhouse-style weekend social with host rules and approved entry only."]
  ] as const;
  for (let i = 0; i < events.length; i++) {
    const [id, title, area, vibe, partyType, guestLimit, price, description] = events[i];
    await prisma.event.upsert({ where: { id }, update: {}, create: { id, title, area, vibe, partyType, guestLimit, price, description, dateTime: new Date(Date.now() + (i + 3) * 86400000), exactLocation: `${area} private venue - shared only after approval`, rules: "18+ only. Respect host rules. No address sharing. Entry only after approval.", status: EventStatus.APPROVED, hostId: admin.id } });
  }
}
main().finally(async () => prisma.$disconnect());
