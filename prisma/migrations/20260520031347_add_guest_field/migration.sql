/*
  Warnings:

  - A unique constraint covering the columns `[guest_token]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "user_type" AS ENUM ('guest', 'active');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "conversion_status" TEXT,
ADD COLUMN     "conversion_triggered_at" TIMESTAMP(3),
ADD COLUMN     "guest_converted_at" TIMESTAMP(3),
ADD COLUMN     "guest_created_at" TIMESTAMP(3),
ADD COLUMN     "guest_token" TEXT,
ADD COLUMN     "referred_by_user_id" INTEGER,
ADD COLUMN     "user_type" "user_type" NOT NULL DEFAULT 'guest';

-- CreateIndex
CREATE UNIQUE INDEX "User_guest_token_key" ON "User"("guest_token");
