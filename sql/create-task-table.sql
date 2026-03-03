--
-- Create the task table and add some sample tasks.
--
DROP TABLE IF EXISTS `task`;
CREATE TABLE `task` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `completed` TINYINT(1) DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO task (`title`, `completed`) VALUES
    ('Buy milk', 0),
    ('Pay bills', 1),
    ('Walk the dog', 0)
;
