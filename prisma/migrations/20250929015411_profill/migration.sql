/*
  Warnings:

  - You are about to drop the `divisi` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `jabatan` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `profille` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[username]` on the table `Employee` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `username` to the `Employee` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `profille` DROP FOREIGN KEY `Profille_divisiId_fkey`;

-- DropForeignKey
ALTER TABLE `profille` DROP FOREIGN KEY `Profille_jabatanId_fkey`;

-- AlterTable
ALTER TABLE `employee` ADD COLUMN `role` ENUM('ADMIN', 'COADMIN', 'BASIC') NOT NULL DEFAULT 'BASIC',
    ADD COLUMN `username` VARCHAR(191) NOT NULL,
    MODIFY `email` VARCHAR(191) NULL,
    MODIFY `number` INTEGER NULL;

-- DropTable
DROP TABLE `divisi`;

-- DropTable
DROP TABLE `jabatan`;

-- DropTable
DROP TABLE `profille`;

-- CreateTable
CREATE TABLE `Profill` (
    `id` VARCHAR(191) NOT NULL,
    `employeeId` VARCHAR(191) NOT NULL,
    `lokasiId` VARCHAR(191) NOT NULL,
    `divisi` VARCHAR(191) NOT NULL,
    `jabatan` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `jenis_kelamin` BOOLEAN NOT NULL,
    `tempat_lahir` VARCHAR(191) NULL,
    `tanggal_lahir` DATETIME(3) NULL,
    `status` BOOLEAN NULL,
    `anak` INTEGER NULL,
    `pendidikan` VARCHAR(191) NULL,
    `alamat` VARCHAR(191) NULL,
    `tanggal_menjabat` DATETIME(3) NULL,
    `tanggal_masuk` DATETIME(3) NULL,

    UNIQUE INDEX `Profill_employeeId_key`(`employeeId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Lokasi` (
    `id` VARCHAR(191) NOT NULL,
    `lokasi` VARCHAR(191) NOT NULL,
    `perusahaanId` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Lokasi_lokasi_key`(`lokasi`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Perusahaan` (
    `id` VARCHAR(191) NOT NULL,
    `perusahaan` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Perusahaan_perusahaan_key`(`perusahaan`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `Employee_username_key` ON `Employee`(`username`);

-- AddForeignKey
ALTER TABLE `Profill` ADD CONSTRAINT `Profill_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `Employee`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Profill` ADD CONSTRAINT `Profill_lokasiId_fkey` FOREIGN KEY (`lokasiId`) REFERENCES `Lokasi`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Lokasi` ADD CONSTRAINT `Lokasi_perusahaanId_fkey` FOREIGN KEY (`perusahaanId`) REFERENCES `Perusahaan`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
