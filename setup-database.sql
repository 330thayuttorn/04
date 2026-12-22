
CREATE DATABASE books_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER 'books_dev'@'127.0.0.1' IDENTIFIED BY 'local_dev_pass';

GRANT ALL PRIVILEGES ON books_db.* TO 'books_dev'@'127.0.0.1';


GRANT ALL PRIVILEGES ON `prisma_migrate_shadow_db%`.* TO 'books_dev'@'127.0.0.1';
