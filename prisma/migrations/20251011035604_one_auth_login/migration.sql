/*
  Warnings:

  - You are about to drop the column `expiresAt` on the `session` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[token]` on the table `session` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE `session` DROP FOREIGN KEY `session_userId_fkey`;

-- AlterTable
ALTER TABLE `session` DROP COLUMN `expiresAt`;

-- CreateIndex
CREATE UNIQUE INDEX `session_token_key` ON `session`(`token`);

-- AddForeignKey
ALTER TABLE `session` ADD CONSTRAINT `session_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
