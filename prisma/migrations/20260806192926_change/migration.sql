/*
  Warnings:

  - You are about to drop the column `eventtype` on the `webhook_events` table. All the data in the column will be lost.
  - Added the required column `eventType` to the `webhook_events` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "webhook_events" DROP COLUMN "eventtype",
ADD COLUMN     "eventType" TEXT NOT NULL;
