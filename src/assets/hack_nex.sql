-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Nov 23, 2025 at 06:16 AM
-- Server version: 10.11.10-MariaDB-log
-- PHP Version: 8.3.27

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hack_nex`
--

-- --------------------------------------------------------

--
-- Table structure for table `registrations`
--

CREATE TABLE `registrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `team_name` varchar(255) DEFAULT NULL,
  `college` varchar(255) DEFAULT NULL,
  `leader_name` varchar(255) DEFAULT NULL,
  `leader_email` varchar(255) DEFAULT NULL,
  `leader_phone` varchar(50) NOT NULL,
  `member_index` int(11) DEFAULT NULL,
  `a1_name` varchar(255) DEFAULT NULL,
  `a1_phone` varchar(50) DEFAULT NULL,
  `a2_name` varchar(255) DEFAULT NULL,
  `a2_phone` varchar(50) DEFAULT NULL,
  `a3_name` varchar(255) DEFAULT NULL,
  `a3_phone` varchar(50) DEFAULT NULL,
  `a4_name` varchar(255) DEFAULT NULL,
  `a4_phone` varchar(50) DEFAULT NULL,
  `a5_name` varchar(255) DEFAULT NULL,
  `a5_phone` varchar(50) DEFAULT NULL,
  `a6_name` varchar(225) DEFAULT NULL,
  `a6_phone` varchar(50) DEFAULT NULL,
  `ps_no` varchar(100) DEFAULT NULL,
  `github` varchar(512) DEFAULT NULL,
  `linkedin` varchar(512) DEFAULT NULL,
  `payment_screenshot` varchar(1024) DEFAULT NULL,
  `total_amount` int(11) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `registrations`
--
ALTER TABLE `registrations`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `registrations`
--
ALTER TABLE `registrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
