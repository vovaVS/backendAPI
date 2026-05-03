/*
  Warnings:

  - You are about to drop the `Post_admin` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User_admin` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `Post_admin` DROP FOREIGN KEY `Post_admin_authorId_fkey`;

-- DropTable
DROP TABLE `Post_admin`;

-- DropTable
DROP TABLE `User_admin`;

-- CreateTable
CREATE TABLE `users` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `login` VARCHAR(191) NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `board` (
    `id_board` INTEGER NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(191) NOT NULL,
    `content` LONGTEXT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `date` TEXT NOT NULL,

    PRIMARY KEY (`id_board`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `board` ADD CONSTRAINT `board_id_board_fkey` FOREIGN KEY (`id_board`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
