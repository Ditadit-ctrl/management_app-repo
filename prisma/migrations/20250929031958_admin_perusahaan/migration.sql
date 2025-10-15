/*
  Warnings:

  - Added the required column `perusahaanId` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Made the column `tanggal_menjabat` on table `profill` required. This step will fail if there are existing NULL values in that column.
  - Made the column `tanggal_masuk` on table `profill` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `employee` ADD COLUMN `perusahaanId` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `profill` MODIFY `tanggal_menjabat` DATETIME(3) NOT NULL,
    MODIFY `tanggal_masuk` DATETIME(3) NOT NULL;

-- AddForeignKey
ALTER TABLE `Employee` ADD CONSTRAINT `Employee_perusahaanId_fkey` FOREIGN KEY (`perusahaanId`) REFERENCES `Perusahaan`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
