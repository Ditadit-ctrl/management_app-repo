-- DropForeignKey
ALTER TABLE `employee` DROP FOREIGN KEY `Employee_perusahaanId_fkey`;

-- DropIndex
DROP INDEX `Employee_perusahaanId_fkey` ON `employee`;

-- AlterTable
ALTER TABLE `employee` MODIFY `perusahaanId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `Employee` ADD CONSTRAINT `Employee_perusahaanId_fkey` FOREIGN KEY (`perusahaanId`) REFERENCES `Perusahaan`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
