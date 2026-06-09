import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  phone: z.string().min(8),
  age: z.coerce.number().min(18),
  gender: z.string().min(1),
  instagram: z.string().optional(),
  area: z.string().min(1),
  occupation: z.string().min(1)
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid signup details. 18+ verification is required." }, { status: 400 });
  }

  const exists = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (exists) {
    return NextResponse.json({ error: "This email already has a profile or pending request." }, { status: 409 });
  }

  const password = await bcrypt.hash(parsed.data.password, 12);
  await prisma.user.create({
    data: {
      ...parsed.data,
      password,
      isVerified: false
    }
  });

  return NextResponse.json({ ok: true, status: "PENDING_VERIFICATION" });
}
