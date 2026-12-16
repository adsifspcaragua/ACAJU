SET @drop_admin_fk = (
    SELECT CONCAT('ALTER TABLE `news` DROP FOREIGN KEY `', CONSTRAINT_NAME, '`')
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'news'
      AND COLUMN_NAME = 'adminId'
      AND REFERENCED_TABLE_NAME IS NOT NULL
    LIMIT 1
);
SET @drop_admin_fk = COALESCE(@drop_admin_fk, 'SELECT 1');
PREPARE drop_admin_fk_stmt FROM @drop_admin_fk;
EXECUTE drop_admin_fk_stmt;
DEALLOCATE PREPARE drop_admin_fk_stmt;
ALTER TABLE `news` MODIFY `adminId` VARCHAR(191) NULL;
ALTER TABLE `news` ADD CONSTRAINT `news_adminId_fkey`
    FOREIGN KEY (`adminId`) REFERENCES `adm`(`id`)
    ON DELETE SET NULL ON UPDATE CASCADE;

SET @drop_admin_fk = (
    SELECT CONCAT('ALTER TABLE `mutirao` DROP FOREIGN KEY `', CONSTRAINT_NAME, '`')
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'mutirao'
      AND COLUMN_NAME = 'adminId'
      AND REFERENCED_TABLE_NAME IS NOT NULL
    LIMIT 1
);
SET @drop_admin_fk = COALESCE(@drop_admin_fk, 'SELECT 1');
PREPARE drop_admin_fk_stmt FROM @drop_admin_fk;
EXECUTE drop_admin_fk_stmt;
DEALLOCATE PREPARE drop_admin_fk_stmt;
ALTER TABLE `mutirao` MODIFY `adminId` VARCHAR(191) NULL;
ALTER TABLE `mutirao` ADD CONSTRAINT `mutirao_adminId_fkey`
    FOREIGN KEY (`adminId`) REFERENCES `adm`(`id`)
    ON DELETE SET NULL ON UPDATE CASCADE;

SET @drop_admin_fk = (
    SELECT CONCAT('ALTER TABLE `project` DROP FOREIGN KEY `', CONSTRAINT_NAME, '`')
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'project'
      AND COLUMN_NAME = 'adminId'
      AND REFERENCED_TABLE_NAME IS NOT NULL
    LIMIT 1
);
SET @drop_admin_fk = COALESCE(@drop_admin_fk, 'SELECT 1');
PREPARE drop_admin_fk_stmt FROM @drop_admin_fk;
EXECUTE drop_admin_fk_stmt;
DEALLOCATE PREPARE drop_admin_fk_stmt;
ALTER TABLE `project` MODIFY `adminId` VARCHAR(191) NULL;
ALTER TABLE `project` ADD CONSTRAINT `project_adminId_fkey`
    FOREIGN KEY (`adminId`) REFERENCES `adm`(`id`)
    ON DELETE SET NULL ON UPDATE CASCADE;

SET @drop_admin_fk = (
    SELECT CONCAT('ALTER TABLE `memory` DROP FOREIGN KEY `', CONSTRAINT_NAME, '`')
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'memory'
      AND COLUMN_NAME = 'adminId'
      AND REFERENCED_TABLE_NAME IS NOT NULL
    LIMIT 1
);
SET @drop_admin_fk = COALESCE(@drop_admin_fk, 'SELECT 1');
PREPARE drop_admin_fk_stmt FROM @drop_admin_fk;
EXECUTE drop_admin_fk_stmt;
DEALLOCATE PREPARE drop_admin_fk_stmt;
ALTER TABLE `memory` MODIFY `adminId` VARCHAR(191) NULL;
ALTER TABLE `memory` ADD CONSTRAINT `memory_adminId_fkey`
    FOREIGN KEY (`adminId`) REFERENCES `adm`(`id`)
    ON DELETE SET NULL ON UPDATE CASCADE;

SET @drop_admin_fk = (
    SELECT CONCAT('ALTER TABLE `document` DROP FOREIGN KEY `', CONSTRAINT_NAME, '`')
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'document'
      AND COLUMN_NAME = 'adminId'
      AND REFERENCED_TABLE_NAME IS NOT NULL
    LIMIT 1
);
SET @drop_admin_fk = COALESCE(@drop_admin_fk, 'SELECT 1');
PREPARE drop_admin_fk_stmt FROM @drop_admin_fk;
EXECUTE drop_admin_fk_stmt;
DEALLOCATE PREPARE drop_admin_fk_stmt;
ALTER TABLE `document` MODIFY `adminId` VARCHAR(191) NULL;
ALTER TABLE `document` ADD CONSTRAINT `document_adminId_fkey`
    FOREIGN KEY (`adminId`) REFERENCES `adm`(`id`)
    ON DELETE SET NULL ON UPDATE CASCADE;

SET @drop_admin_fk = (
    SELECT CONCAT('ALTER TABLE `minimuseumitem` DROP FOREIGN KEY `', CONSTRAINT_NAME, '`')
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'minimuseumitem'
      AND COLUMN_NAME = 'adminId'
      AND REFERENCED_TABLE_NAME IS NOT NULL
    LIMIT 1
);
SET @drop_admin_fk = COALESCE(@drop_admin_fk, 'SELECT 1');
PREPARE drop_admin_fk_stmt FROM @drop_admin_fk;
EXECUTE drop_admin_fk_stmt;
DEALLOCATE PREPARE drop_admin_fk_stmt;
ALTER TABLE `minimuseumitem` MODIFY `adminId` VARCHAR(191) NULL;
ALTER TABLE `minimuseumitem` ADD CONSTRAINT `minimuseumitem_adminId_fkey`
    FOREIGN KEY (`adminId`) REFERENCES `adm`(`id`)
    ON DELETE SET NULL ON UPDATE CASCADE;
