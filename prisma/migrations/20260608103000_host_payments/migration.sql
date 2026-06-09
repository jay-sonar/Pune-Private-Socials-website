-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'SUBMITTED', 'VERIFIED', 'REJECTED');

-- AlterTable
ALTER TABLE "HostApplication"
ADD COLUMN "title" TEXT NOT NULL DEFAULT 'Private Social',
ADD COLUMN "vibe" TEXT NOT NULL DEFAULT 'Private Social',
ADD COLUMN "hostingFee" INTEGER NOT NULL DEFAULT 999,
ADD COLUMN "paymentMethod" TEXT NOT NULL DEFAULT 'UPI',
ADD COLUMN "paymentReference" TEXT NOT NULL DEFAULT 'LEGACY-MANUAL',
ADD COLUMN "paymentNote" TEXT,
ADD COLUMN "paymentStatus" "PaymentStatus" NOT NULL DEFAULT 'SUBMITTED',
ADD COLUMN "publishedEventId" TEXT,
ADD COLUMN "submittedById" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "HostApplication_publishedEventId_key" ON "HostApplication"("publishedEventId");

-- AddForeignKey
ALTER TABLE "HostApplication" ADD CONSTRAINT "HostApplication_submittedById_fkey" FOREIGN KEY ("submittedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
