/*
  Warnings:

  - You are about to drop the column `anak` on the `employee` table. All the data in the column will be lost.
  - You are about to drop the column `divisi` on the `employee` table. All the data in the column will be lost.
  - You are about to drop the column `jabatan` on the `employee` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `employee` table. All the data in the column will be lost.
  - You are about to drop the column `pendidikan` on the `employee` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `employee` table. All the data in the column will be lost.
  - You are about to drop the column `tanggal_masuk` on the `employee` table. All the data in the column will be lost.
  - You are about to drop the column `tanggal_menjabat` on the `employee` table. All the data in the column will be lost.
  - Added the required column `password` to the `Employee` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `employee` DROP COLUMN `anak`,
    DROP COLUMN `divisi`,
    DROP COLUMN `jabatan`,
    DROP COLUMN `name`,
    DROP COLUMN `pendidikan`,
    DROP COLUMN `status`,
    DROP COLUMN `tanggal_masuk`,
    DROP COLUMN `tanggal_menjabat`,
    ADD COLUMN `password` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `Profille` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `status` BOOLEAN NOT NULL,
    `anak` INTEGER NOT NULL,
    `pendidikan` VARCHAR(191) NOT NULL,
    `tanggal_menjabat` DATETIME(3) NOT NULL,
    `tanggal_masuk` DATETIME(3) NOT NULL,
    `jabatanId` VARCHAR(191) NOT NULL,
    `divisiId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Jabatan` (
    `id` VARCHAR(191) NOT NULL,
    `jabatan` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Jabatan_jabatan_key`(`jabatan`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Divisi` (
    `id` VARCHAR(191) NOT NULL,
    `divisi` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Divisi_divisi_key`(`divisi`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Profille` ADD CONSTRAINT `Profille_jabatanId_fkey` FOREIGN KEY (`jabatanId`) REFERENCES `Jabatan`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Profille` ADD CONSTRAINT `Profille_divisiId_fkey` FOREIGN KEY (`divisiId`) REFERENCES `Divisi`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
