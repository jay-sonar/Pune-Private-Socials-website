import { Role } from "@prisma/client";
declare module "next-auth" { interface Session { user: { id: string; name?: string | null; email?: string | null; image?: string | null; role: Role; isVerified: boolean } } interface User { role: Role; isVerified: boolean } }
declare module "next-auth/jwt" { interface JWT { id: string; role: Role; isVerified: boolean } }
