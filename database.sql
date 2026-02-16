
-- SQL Dump untuk Sistem Manajemen Tim Shifting TeamHub
-- Generate Date: 2024-05-20

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- --------------------------------------------------------
-- 1. Create Database (Opsional, silakan sesuaikan)
-- --------------------------------------------------------
CREATE DATABASE IF NOT EXISTS `teamhub_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `teamhub_db`;

-- --------------------------------------------------------
-- 2. Tabel `team_members`
-- --------------------------------------------------------
CREATE TABLE `team_members` (
  `id` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  `fullName` varchar(255) NOT NULL,
  `nik` varchar(50) NOT NULL,
  `dob` date NOT NULL,
  `joinDate` date NOT NULL,
  `photoUrl` longtext DEFAULT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `position` varchar(100) NOT NULL,
  `role` enum('ADMIN','USER') NOT NULL,
  `offset` int(11) DEFAULT 0,
  `leaveQuota` int(11) DEFAULT 12,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert Initial Team Members (Semua non-admin menjadi USER)
INSERT INTO `team_members` (`id`, `name`, `fullName`, `nik`, `dob`, `joinDate`, `username`, `password`, `position`, `role`, `offset`, `leaveQuota`) VALUES
('admin-0', 'Administrator', 'System Administrator', 'ADMIN-001', '1990-01-01', '2023-01-01', 'admin', 'password123', 'System Admin', 'ADMIN', 0, 0),
('1', 'Lian', 'Lian Sholahudin S.Kom', 'RTC-26001', '1995-05-12', '2023-06-15', 'lian_sh', 'password123', 'CC 9 - Jabalinus', 'USER', 0, 12),
('2', 'HomSyah', 'HomSyah SekarSari Putri', 'RTC-26002', '1998-02-20', '2024-01-10', 'homsyah_ss', 'password123', 'RTC 1 ALL IN PLUS MANGGIS', 'USER', 0, 12),
('3', 'Calvin', 'Calvin PraSetyo Utama', 'RTC-26003', '1997-11-05', '2023-08-20', 'calvin_ps', 'password123', 'RTC 2 ALL IN PLUS MANGGIS', 'USER', 0, 12),
('4', 'Nutfi', 'Nutfi Winarko Pratama', 'RTC-26004', '1996-07-25', '2023-09-01', 'nutfi_w', 'password123', 'RTC 1 ALL IN PLUS SANGGARAN', 'USER', 0, 12),
('5', 'Rizki', 'Mohammad Rizki Alamsyah', 'RTC-26005', '1999-12-30', '2024-02-15', 'rizki_m', 'password123', 'RTC 1 REO (SCU)', 'USER', 0, 12),
('6', 'Syamsudin', 'SyamSudin USman Bunga', 'RTC-26006', '1994-03-18', '2023-05-10', 'syamsudin_ub', 'password123', 'RTC 1 AMPENAN (SCU)', 'USER', 0, 12),
('7', 'Gadis', 'Gadis Faradipa Putri Melati', 'RTC-26007', '2000-08-08', '2024-03-01', 'gadis_fp', 'password123', 'RTC 3 JABALINUS MIX QI', 'USER', 0, 12),
('8', 'Randy', 'Randy Wijaya Kusuma', 'BCK-26008', '1996-01-15', '2024-01-20', 'randy_w', 'password123', 'BACKUP', 'USER', 0, 12),
('9', 'Syakira', 'Syakira Nur Ramadhania', 'BCK-26009', '2001-10-10', '2024-04-15', 'syakira_nr', 'password123', 'BACKUP', 'USER', 0, 12);

-- --------------------------------------------------------
-- 3. Tabel `attendance`
-- --------------------------------------------------------
CREATE TABLE `attendance` (
  `id` varchar(50) NOT NULL,
  `userId` varchar(50) NOT NULL,
  `date` date NOT NULL,
  `timestamp` varchar(50) NOT NULL,
  `status` enum('HADIR','IZIN','SAKIT','ALPHA','CUTI') NOT NULL,
  `note` text DEFAULT NULL,
  `overtime` int(11) DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  CONSTRAINT `attendance_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `team_members` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------
-- 4. Tabel `breaks`
-- --------------------------------------------------------
CREATE TABLE `breaks` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `userId` varchar(50) NOT NULL,
  `date` date NOT NULL,
  `startTime` time NOT NULL,
  `endTime` time NOT NULL,
  `backupId` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  KEY `backupId` (`backupId`),
  CONSTRAINT `breaks_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `team_members` (`id`) ON DELETE CASCADE,
  CONSTRAINT `breaks_ibfk_2` FOREIGN KEY (`backupId`) REFERENCES `team_members` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------
-- 5. Tabel `substitutions`
-- --------------------------------------------------------
CREATE TABLE `substitutions` (
  `id` varchar(50) NOT NULL,
  `originalUserId` varchar(50) NOT NULL,
  `substituteUserId` varchar(50) NOT NULL,
  `date` date NOT NULL,
  `reason` text DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `originalUserId` (`originalUserId`),
  KEY `substituteUserId` (`substituteUserId`),
  CONSTRAINT `substitutions_ibfk_1` FOREIGN KEY (`originalUserId`) REFERENCES `team_members` (`id`) ON DELETE CASCADE,
  CONSTRAINT `substitutions_ibfk_2` FOREIGN KEY (`substituteUserId`) REFERENCES `team_members` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

COMMIT;
