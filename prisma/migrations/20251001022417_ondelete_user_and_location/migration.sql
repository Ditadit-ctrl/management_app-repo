-- DropForeignKey
ALTER TABLE `karyawan` DROP FOREIGN KEY `Karyawan_lokasiId_fkey`;

-- DropForeignKey
ALTER TABLE `karyawan` DROP FOREIGN KEY `Karyawan_userId_fkey`;

-- DropForeignKey
ALTER TABLE `lokasi` DROP FOREIGN KEY `Lokasi_perusahaanId_fkey`;

-- DropIndex
DROP INDEX `Karyawan_lokasiId_fkey` ON `karyawan`;

-- DropIndex
DROP INDEX `Lokasi_perusahaanId_fkey` ON `lokasi`;

-- AlterTable
ALTER TABLE `karyawan` MODIFY `lokasiId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `Karyawan` ADD CONSTRAINT `Karyawan_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Karyawan` ADD CONSTRAINT `Karyawan_lokasiId_fkey` FOREIGN KEY (`lokasiId`) REFERENCES `Lokasi`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Lokasi` ADD CONSTRAINT `Lokasi_perusahaanId_fkey` FOREIGN KEY (`perusahaanId`) REFERENCES `Perusahaan`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
