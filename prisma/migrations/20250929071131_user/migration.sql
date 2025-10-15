/*
  Warnings:

  - You are about to drop the `employee` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `profill` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `employee` DROP FOREIGN KEY `Employee_perusahaanId_fkey`;

-- DropForeignKey
ALTER TABLE `profill` DROP FOREIGN KEY `Profill_employeeId_fkey`;

-- DropForeignKey
ALTER TABLE `profill` DROP FOREIGN KEY `Profill_lokasiId_fkey`;

-- DropTable
DROP TABLE `employee`;

-- DropTable
DROP TABLE `profill`;

-- CreateTable
CREATE TABLE `User` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NULL,
    `number` INTEGER NULL,
    `username` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `perusahaanId` VARCHAR(191) NULL,
    `role` ENUM('ADMIN', 'COADMIN', 'BASIC') NOT NULL DEFAULT 'BASIC',

    UNIQUE INDEX `User_email_key`(`email`),
    UNIQUE INDEX `User_number_key`(`number`),
    UNIQUE INDEX `User_username_key`(`username`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Karyawan` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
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
    `tanggal_menjabat` DATETIME(3) NOT NULL,
    `tanggal_masuk` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Karyawan_userId_key`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `User` ADD CONSTRAINT `User_perusahaanId_fkey` FOREIGN KEY (`perusahaanId`) REFERENCES `Perusahaan`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Karyawan` ADD CONSTRAINT `Karyawan_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Karyawan` ADD CONSTRAINT `Karyawan_lokasiId_fkey` FOREIGN KEY (`lokasiId`) REFERENCES `Lokasi`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
