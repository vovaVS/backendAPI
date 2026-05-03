-- DropIndex
DROP INDEX `users_email_key` ON `users`;

-- DropIndex
DROP INDEX `users_password_key` ON `users`;

-- AlterTable
ALTER TABLE `users` MODIFY `email` TEXT NOT NULL,
    MODIFY `login` TEXT NULL,
    MODIFY `password` TEXT NOT NULL;
