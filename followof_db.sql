-- MariaDB dump 10.17  Distrib 10.4.11-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: followof
-- ------------------------------------------------------
-- Server version	10.4.11-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `admins` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `admins_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'admin@admin.com','$2y$10$9x5j/gRnBgxCJumN9D6spObcD5wajPFakijLBzRgj//tS19mpW.KO','2023-01-27 23:52:30','2023-01-29 12:51:06');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `announcements`
--

DROP TABLE IF EXISTS `announcements`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `announcements` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `allow_close` tinyint(1) NOT NULL DEFAULT 1,
  `default` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `announcements`
--

LOCK TABLES `announcements` WRITE;
/*!40000 ALTER TABLE `announcements` DISABLE KEYS */;
/*!40000 ALTER TABLE `announcements` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `api_logs`
--

DROP TABLE IF EXISTS `api_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `api_logs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) NOT NULL,
  `site` enum('followof','onlyfans') COLLATE utf8mb4_unicode_ci NOT NULL,
  `url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `method` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `body` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` int(11) NOT NULL,
  `response` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `api_logs`
--

LOCK TABLES `api_logs` WRITE;
/*!40000 ALTER TABLE `api_logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `api_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `banks`
--

DROP TABLE IF EXISTS `banks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `banks` (
  `user_id` bigint(20) NOT NULL,
  `country` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `currency` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `holder_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `bank_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `routing_number` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `account_number` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `iban` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `banks`
--

LOCK TABLES `banks` WRITE;
/*!40000 ALTER TABLE `banks` DISABLE KEYS */;
/*!40000 ALTER TABLE `banks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `failed_jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `failed_jobs`
--

LOCK TABLES `failed_jobs` WRITE;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `faqs`
--

DROP TABLE IF EXISTS `faqs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `faqs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `type` enum('home','dashboard','tip') COLLATE utf8mb4_unicode_ci NOT NULL,
  `question` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `answer` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `order` int(11) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `faqs`
--

LOCK TABLES `faqs` WRITE;
/*!40000 ALTER TABLE `faqs` DISABLE KEYS */;
INSERT INTO `faqs` VALUES (1,'home','Why should I follow my old followers?','It’s much easier to sell to an old fan of yours than to constantly find new fans, so don’t waste all these existing fans you’ve built up! \n\nBy following expired fans, a number of them will see that and resub to you straight away. It’s possible they didn’t even realize they had unsubbed, we have spoken to many fans who’s subscription was cancelled without them knowing it! \n\nOnce you’re following a fan, you’re able to send mass DMs directly to them, you can send them sneak peaks of new content they are missing and resub offers etc to get them to come back. \n\nYou are also able to send out mass PPV messages to all users you are following, so you can continue to generate sales from these old fans even if they are not resubbed!',1,'2023-01-29 12:52:33','2023-01-29 12:52:33'),(2,'home','Is it safe?','Yes! The tool only performs actions that are possible for you to do manually yourself (although trying to do this manually can be incredibly frustrating and time consuming).\n \nWe will never ask you for your onlyfans log in info, the tool will run in your own browser using your own connection / IP so onlyfans won’t be able to tell it’s not you doing these actions. \n\nYou have full control of the tool, you can see all the actions it’s performing and turn it on / off whenever you like from your dashboard.',2,'2023-01-29 12:53:06','2023-01-29 12:53:06'),(3,'home','How does it work?','Simply create an account by clicking the “Start my free trial” button and follow the instructions to get the google chrome extension on your browser. Once added you just need to click one button and the tool will do the rest for you!\n\nIt’s 100% free to try, so you can test it out to see if it adds value to you, and if it’s not for you, no problem! One click on the tool and it will stop following your fans, and another click will remove the extension from your browser completely.',3,'2023-01-29 12:53:56','2023-01-29 12:53:56'),(4,'home','Will if follow all of my fans?','You can set the tool to follow all your fans, just active or just expired. \n\nThe tool will only follow free accounts and skip any premium (paid for) accounts. \n\nYou can also easily flag certain fans as “do not follow” and it will not follow those accounts.',4,'2023-01-29 12:54:15','2023-01-29 12:54:15'),(5,'home','How many fans can I follow?','Currently, there is no limit no how many fans you can follow which is why this is a fantastic way to easily boost your income. \n\nHowever Onlyfans may remove the ability to follow old fans at any time (it has done recently in the past). So we recommend you try follow as many people as soon as you can to lock in those followers before they remove this feature again.',5,'2023-01-29 12:54:59','2023-01-29 12:54:59'),(6,'home','I have another question or a feature suggestion to improve the tool…','Please click the contact page at the top of the page and let us know! :)',6,'2023-01-29 12:55:14','2023-01-29 12:55:14'),(7,'dashboard','Why do I need to be use a desktop version of chrome?','The tool is an extension that sits on your chrome browser which can then perform actions on your behalf. Unfortunately mobile devices do not support chrome extensions. \n \nYou should be able to use any desktop version of chrome (on windows or apple) and it will work. \n\nIf you need a firefox extension please contact us and let us know.',1,'2023-01-29 12:56:11','2023-01-29 13:15:44'),(8,'dashboard','Do I need to be online for this run the tool?','Yes, the tool uses your connection to perform any action, that way onlyfans will only see you performing actions on your account and not some random 3rd party. \n\nYou don’t need to be on this website or onlyfans, as long as you set the tool off, you can continue to use chrome on other websites, or minimise it and do other things on your computer and the tool will continue to run. \n\nWe are looking into building a virtual computer version of the extension that you can log into once and it will continue to run even if you’re offline. If you are interested in being in our test group for this please get in contact with us.',2,'2023-01-29 12:57:10','2023-01-29 13:15:44'),(9,'dashboard','The extension isn’t connecting to OF / it’s not working?','If the tool has never worked (it was unable to scan, or follow), please open onlyfans in another browser and check you are logged in. If you are, please contact us to look into it. \n\nIf the tool has worked previously and is not currently working, the most common reason for this is that onlyfans is either down or running slowly. Please try waiting some minutes and then trying again, and if still not working, restart the browser try again.',3,'2023-01-29 12:58:37','2023-01-29 13:32:12'),(10,'dashboard','Why can I only follow a certain maximum number of fans each day?','If you are following 100+ fans and then the tool is stopping, it’s possible you are hitting the daily onlyfans limit. \n\nOnlyfans changes this limit often, and from our experimenting it is different for everyone depending on if you have previously followed the fan before and some other factors. \n\nThe tool will automatically pause and start again the next day if you have hit the limit.',4,'2023-01-29 12:59:34','2023-01-29 13:15:44'),(11,'dashboard','Why am I not able to follow as many fans as it says I have?','Even though you might have 10,000 total fans, it might only be possible to follow say 8,000. \n\nThis is for a number of reasons, some fans might have the follow option turned off, or more commonly the accounts might be inactive due to being deleted, banned etc, and therefore it’s not possible to follow them any more.',5,'2023-01-29 13:00:35','2023-01-29 13:15:44'),(12,'dashboard','The extension is stuck on the \"Checking your onlyfans account. Please wait a moment...” message, why?','When this happens, normally it means onlyfans is not responding or loading very slow. \n\nPlease wait 5 – 10 minutes and try again. If the problem is still happening after a while and onlyfans is running fine, please restart your browser and if still not fixed, please contact us.',6,'2023-01-29 13:00:55','2023-01-29 13:32:52'),(13,'dashboard','Can I use the tool in incognito mode?','No, you have to log into your OF account in your normal browser for the extension to work. \n\nIf you have more than 1 OF account you would like to run the extension on, please get in contact with us and we can add multi user support for you.',7,'2023-01-29 13:01:12','2023-01-29 13:15:44'),(14,'dashboard','I have a suggestion on how to improve the tool.','Please contact us and let us know any ideas you have for the tool and we can try implement them for you!',9,'2023-01-29 13:01:30','2023-01-29 13:15:44'),(15,'tip','Turn on the time waster helper!','This should be turned on by default, but make sure it is... \n\nOnce you have the extension installed, go to your inbox and open up a message, at the top of the page you will see the “time waster helper” info. This will show you if that particular fan has an active sub to you, has resub turned on and how much they have spent on you… using this information can quickly help you avoid all those people that are just going to waste your time!',1,'2023-01-29 13:07:48','2023-01-29 13:31:06'),(16,'tip','Unfollow and skip annoying users.','If you have certain fans that are rude, annoying or a time waste, make sure you flag them to “skip follow” so the tool doesn’t follow them. \n\nYou can do this 2 ways… either in the user table on your dashboard, find the user and click the 3 dots next to that row on the right side. Or you can do it directly on onlyfans in the inbox, when you get an annoying message, simply click the “don’t follow” link at the top next to their username.',2,'2023-01-29 13:08:55','2023-01-29 13:08:55'),(17,'tip','Follow soon and often','Being able to send out mass messages to your old subs is very powerful, however we don’t know how much longer onlyfans will let users do this. They recently turned this feature off and only turned it on again due to the hugely negative response from the creators. \n\nSo we recommend to take of advantage of it as soon as you can as we never know when it will be gone again.',3,'2023-01-29 13:09:20','2023-01-29 13:09:20'),(18,'tip','You don’t need to scan every day','Depending on how many new fans you get each week, and how many you still have to follow, maybe you only need to run the scan full one time once a week maximum, for some even less. \n\nScanning all fans can take time, unfortunately this is due to onlyfans limits. But if you set the scan to run, you can get on with something else on your computer and leave it running in the background.',4,'2023-01-29 13:09:49','2023-01-29 13:09:49'),(19,'dashboard','Why does scanning for fans take so long?','Every time the scan runs, it needs to check ALL your fans, and the speed the extension can do that is limited by the onlyfans website. Some days are quicker than others depending on if onlyfans is running slowly that day. \n\nYou don’t need to sit and watch the scan running though… once you set the scan running, you can get on with anything else on your computer and leave it running in the background.  \n\nIf you have a lot of subs, we recommend changing the scan frequency to run something like once a week (or doing it manually when you need to).',8,'2023-01-29 13:15:25','2023-01-29 13:15:44'),(20,'tip','Getting old subs back','We find one of the best ways to get old fans subbed back is to regularly send a mass messages out to them with a couple of “sneak peaks” of recent content that they have missed and to sub back to see the rest of that set etc.\n \nYou can combine this with a discount for expired fans (you can add a new one of these in your promotions), and include the discount they will get in the text of the message you send. \n\nMake sure when sending out these mass messages to people you are following, you exclude “Active” fans so as they already have an active subscription.',5,'2023-01-29 13:17:49','2023-01-29 13:17:49'),(21,'tip','Your renewal link','It’s a good idea whenever you message expired fans asking them to come back to include your renew link directly in the message. \n\nYour renewal link is https://onlyfans.com/YOUROFUSERNAME?enable_renew=1',6,'2023-01-29 13:18:41','2023-01-29 13:18:41'),(22,'tip','Schedule your posts and messages','This is personal preference, but we have found that spending some time planning out and queuing up your upcoming posts and messages really helps reduce the anxiety of having to constantly find something to post.   \n\nWe tend to queue at least 1 months’ worth of posts, as well as the weekly resub reminders to old fans and PPV mass DMs queued and ready to be sent out automatically.',7,'2023-01-29 13:19:33','2023-01-29 13:19:33'),(23,'tip','Recycle PPV content.','This is one of our favorite tips that has really helped boost sales with very little effort and is reusing old content! \n\nAfter some time has passed since sending an older PPV, go to your “Mass messages statistics” page, click on “Message buyers” who have bought a specific PPV, you can then add this group of buyers to a list, call it for example “Bought name of PPV”. \n\nYou can then “unsend” that specific PPV message (not necessary, but we like to do it), and then send that same PPV out again, but exclude the list that has previously bought it, that way you don’t run the risk of a fan buying the same content twice. \n\nThis can be continued every few months with the same content, over and over…  you can experiment with different wording, pricing, preview image etc also each time to see what works best for you and gets the highest open rates.',8,'2023-01-29 13:20:15','2023-01-29 13:20:15'),(24,'tip','Experiment with pricing','Experiment with both your profile price and PPV prices… a lot of creators will arbitrarily pick a price when they start, and stick with it forever without trying other prices. \n\nFor example… If you always charge $10 for a PPV, try making one of them $20, $30 etc and comparing the open rates in your message statistics page. If you are able to double the price, and the sales don’t fall 50%, then it’s worth trying this price more often. Similarity, if you can reduce the price by 50% but you get 4x more opens than normal, then you could try this more. \n\nAnd remember, you can experiment with pricing for the same PPV you have previously sent out… and send out older PPVs at “limited time 50% discounts” etc, just remember to exclude buyers that have already bought this set.',9,'2023-01-29 13:21:04','2023-01-29 13:21:04'),(25,'tip','Experiment with limited availability','One thing that has worked well for us is having limited content that won’t be available ever again after 24 / 48 hours. \n\nYou can make it themed (Xmas set, Easter video, Birthday Pics etc etc), or just some monthly theme (January’s limited video), or can just go with a “weekly mystery pic” etc etc. \n\nAnd when you send this out make it clear it’s this content will only be available for the next 24 hours and after this you will be unsending the message and if you miss it, it won’t ever be available ever again. \n\nIt’s worth making a post 24 – 48 hours on your profile / as a dm letting people know when you will be sending it out, so if they don’t want to miss it, be sure to check their DMs on that date! \n\nYou can also do a similar thing, but instead of making it unavailable, increasing the price. So for the next 24 hours it will be 50% off, and after this the price going forward will be x…',10,'2023-01-29 13:30:09','2023-01-29 13:30:09'),(26,'tip','Contact us!','If you have any questions, something you don’t like or ideas how we can improve the tool for you, please contact us and let us know we are always looking for ways to improve the tool.',11,'2023-01-29 13:30:24','2023-01-29 13:30:24');
/*!40000 ALTER TABLE `faqs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `feedbacks`
--

DROP TABLE IF EXISTS `feedbacks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `feedbacks` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) DEFAULT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `attach` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `read` tinyint(1) NOT NULL DEFAULT 0,
  `replied` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `feedbacks`
--

LOCK TABLES `feedbacks` WRITE;
/*!40000 ALTER TABLE `feedbacks` DISABLE KEYS */;
/*!40000 ALTER TABLE `feedbacks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `logs`
--

DROP TABLE IF EXISTS `logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `logs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) NOT NULL,
  `type` enum('error','info') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'error',
  `log` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `api_log_id` bigint(20) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `logs`
--

LOCK TABLES `logs` WRITE;
/*!40000 ALTER TABLE `logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `memberships`
--

DROP TABLE IF EXISTS `memberships`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `memberships` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `product_id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'stripe id of this product.',
  `price` varchar(8) COLLATE utf8mb4_unicode_ci NOT NULL,
  `period` tinyint(4) NOT NULL,
  `unit` enum('month','year','day') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'month',
  `follow_limit` int(11) DEFAULT NULL,
  `order` int(11) NOT NULL DEFAULT 0,
  `default` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `memberships`
--

LOCK TABLES `memberships` WRITE;
/*!40000 ALTER TABLE `memberships` DISABLE KEYS */;
/*!40000 ALTER TABLE `memberships` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES (1,'2014_10_12_000000_create_users_table',1),(2,'2014_10_12_100000_create_password_resets_table',1),(3,'2019_08_19_000000_create_failed_jobs_table',1),(4,'2019_12_14_000001_create_personal_access_tokens_table',1),(5,'2021_10_22_181211_add_expired_at_to_personal_access_tokens_table',1),(6,'2022_10_21_213204_create_admins_table',1),(7,'2022_10_22_021313_create_faqs_table',1),(8,'2022_10_22_021915_create_feedbacks_table',1),(9,'2022_10_22_022017_create_referrals_table',1),(10,'2022_10_22_022121_create_subs_table',1),(11,'2022_10_22_022216_create_memberships_table',1),(12,'2022_10_22_022329_create_transactions_table',1),(13,'2022_10_22_022634_create_saved_cards_table',1),(14,'2022_10_22_022738_create_settings_table',1),(15,'2022_11_03_000304_create_onlyfans_table',1),(16,'2022_11_08_204528_create_profiles_table',1),(17,'2022_11_13_212348_create_api_logs_table',1),(18,'2022_11_14_025636_create_logs_table',1),(19,'2022_11_26_145822_create_banks_table',1),(20,'2022_11_27_010247_create_withdrawals_table',1),(21,'2022_11_28_183337_create_prices_table',1),(22,'2023_01_06_193855_create_announcements_table',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `onlyfans`
--

DROP TABLE IF EXISTS `onlyfans`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `onlyfans` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) NOT NULL,
  `onlyfans_id` bigint(20) NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `username` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `avatar` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `subscribePrice` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `performerTop` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '% for admin table',
  `lifetime_balance` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pending_balance` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `payout_stats` longtext COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `all` int(11) NOT NULL DEFAULT 0,
  `active` int(11) NOT NULL DEFAULT 0,
  `expired` int(11) NOT NULL DEFAULT 0,
  `following` int(11) NOT NULL DEFAULT 0,
  `scanned_at` bigint(20) DEFAULT NULL,
  `total_followed` int(11) NOT NULL DEFAULT 0,
  `followed_active` int(11) NOT NULL DEFAULT 0,
  `followed_expired` int(11) NOT NULL DEFAULT 0,
  `followed_at` bigint(20) DEFAULT NULL,
  `cookie` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `onlyfans`
--

LOCK TABLES `onlyfans` WRITE;
/*!40000 ALTER TABLE `onlyfans` DISABLE KEYS */;
/*!40000 ALTER TABLE `onlyfans` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `password_resets`
--

DROP TABLE IF EXISTS `password_resets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `password_resets` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `type` enum('admin','user') COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `password_resets_email_index` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `password_resets`
--

LOCK TABLES `password_resets` WRITE;
/*!40000 ALTER TABLE `password_resets` DISABLE KEYS */;
/*!40000 ALTER TABLE `password_resets` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `personal_access_tokens`
--

DROP TABLE IF EXISTS `personal_access_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint(20) unsigned NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expired_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `personal_access_tokens`
--

LOCK TABLES `personal_access_tokens` WRITE;
/*!40000 ALTER TABLE `personal_access_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `personal_access_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `prices`
--

DROP TABLE IF EXISTS `prices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `prices` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `price_id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `membership_id` bigint(20) NOT NULL,
  `offer_type` enum('offer','referral') COLLATE utf8mb4_unicode_ci NOT NULL,
  `offer_id` bigint(20) DEFAULT NULL,
  `price` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `prices`
--

LOCK TABLES `prices` WRITE;
/*!40000 ALTER TABLE `prices` DISABLE KEYS */;
/*!40000 ALTER TABLE `prices` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `profiles`
--

DROP TABLE IF EXISTS `profiles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `profiles` (
  `user_id` bigint(20) NOT NULL,
  `country` varchar(5) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `referral_balance` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '0' COMMENT 'The credit amount they received when someone used their referral link.',
  `name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'The name they input when start subscription.',
  `follow_tool` tinyint(1) NOT NULL DEFAULT 1,
  `follow_active_subs` tinyint(1) NOT NULL DEFAULT 1,
  `follow_expired_subs` tinyint(1) NOT NULL DEFAULT 1,
  `follow_priority` enum('active','expired') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'expired',
  `follow_order` enum('0','1','2','3') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '0',
  `daily_max_follow` int(11) DEFAULT NULL,
  `scan_tool` tinyint(1) NOT NULL DEFAULT 1,
  `scan_interval` bigint(20) NOT NULL DEFAULT 172800000,
  `time_waster_helper` tinyint(1) NOT NULL DEFAULT 1,
  `onlyfans_id` bigint(20) DEFAULT NULL COMMENT 'The id of onlyfans account.',
  `username` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'The username of onlyfans account but they can change.',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `profiles`
--

LOCK TABLES `profiles` WRITE;
/*!40000 ALTER TABLE `profiles` DISABLE KEYS */;
/*!40000 ALTER TABLE `profiles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `referrals`
--

DROP TABLE IF EXISTS `referrals`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `referrals` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `type` enum('offer','referral') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'referral',
  `user_id` bigint(20) DEFAULT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `code` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'It may contain sub url for offer.',
  `description` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `discount` decimal(8,2) DEFAULT NULL COMMENT 'It is only for offer.',
  `discount_type` enum('','$','%') COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'It is only for offer.',
  `clicks` bigint(20) NOT NULL DEFAULT 0,
  `signups` bigint(20) NOT NULL DEFAULT 0,
  `upgrades` bigint(20) NOT NULL DEFAULT 0,
  `default` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `referrals_code_unique` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `referrals`
--

LOCK TABLES `referrals` WRITE;
/*!40000 ALTER TABLE `referrals` DISABLE KEYS */;
/*!40000 ALTER TABLE `referrals` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `saved_cards`
--

DROP TABLE IF EXISTS `saved_cards`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `saved_cards` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) NOT NULL,
  `paymentMethod_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `brand` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `brand_icon` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'unknown.svg',
  `last4` varchar(4) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `saved_cards`
--

LOCK TABLES `saved_cards` WRITE;
/*!40000 ALTER TABLE `saved_cards` DISABLE KEYS */;
/*!40000 ALTER TABLE `saved_cards` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `settings`
--

DROP TABLE IF EXISTS `settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `settings` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `settings_key_unique` (`key`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `settings`
--

LOCK TABLES `settings` WRITE;
/*!40000 ALTER TABLE `settings` DISABLE KEYS */;
INSERT INTO `settings` VALUES (1,'site_name','FollowOF','2023-01-27 23:52:30','2023-01-27 23:52:30'),(2,'favicon','favicon.ico','2023-01-27 23:52:30','2023-01-27 23:52:30'),(3,'contact_email','contact@followof.com','2023-01-27 23:52:30','2023-01-31 23:45:59'),(4,'feedback_email','feedback@followof.com','2023-01-27 23:52:30','2023-01-31 23:45:59'),(5,'chrome_store','https://chrome.google.com/webstore/detail/followof-onlyfans-fan-fol/fphmoancknichloikkanedjfmenedgdp','2023-01-27 23:52:30','2023-01-31 23:45:59'),(6,'signinfo_link','https://ofautofollower.com/pilot/onlyfans/signinfo.json','2023-01-27 23:52:30','2023-01-27 23:52:30'),(7,'referral_discount','50','2023-01-27 23:52:30','2023-02-03 00:08:35'),(8,'referral_credit','50','2023-01-27 23:52:30','2023-02-03 00:08:35'),(9,'free_period',NULL,'2023-01-27 23:52:30','2023-01-27 23:52:30'),(10,'free_follow_limit','25','2023-01-27 23:52:30','2023-01-31 23:45:59'),(11,'fetch_limit','10','2023-01-27 23:52:30','2023-01-31 23:45:59'),(12,'scan_intervals','1 hours,6 hours,12 hours,1 days,2 days,3 days,1 weeks,2 weeks,3 weeks,1 months,2 months,3 months','2023-01-27 23:52:30','2023-01-31 23:45:59'),(13,'follow_min_interval','500','2023-01-27 23:52:30','2023-01-31 23:45:59'),(14,'follow_max_interval','3000','2023-01-27 23:52:30','2023-01-31 23:45:59');
/*!40000 ALTER TABLE `settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subs`
--

DROP TABLE IF EXISTS `subs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `subs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `onlyfans_id` bigint(20) NOT NULL,
  `sub_id` bigint(20) NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `username` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `displayName` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `avatar` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `active` tinyint(1) NOT NULL,
  `rebill` enum('-','On','Off') COLLATE utf8mb4_unicode_ci NOT NULL,
  `subscribe_at` bigint(20) DEFAULT NULL,
  `expired_at` bigint(20) DEFAULT NULL,
  `duration` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `totalSumm` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `subscribesSumm` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `postsSumm` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `messagesSumm` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `streamsSumm` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tipsSumm` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `last_seen` bigint(20) DEFAULT NULL,
  `status` enum('followed','skipped','pending') COLLATE utf8mb4_unicode_ci NOT NULL,
  `allowed` tinyint(1) NOT NULL DEFAULT 1,
  `error` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subs`
--

LOCK TABLES `subs` WRITE;
/*!40000 ALTER TABLE `subs` DISABLE KEYS */;
/*!40000 ALTER TABLE `subs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `transactions`
--

DROP TABLE IF EXISTS `transactions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `transactions` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) NOT NULL,
  `customer_id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subscription_id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `invoice_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `invoice_url` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `invoice_number` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `membership_id` int(11) DEFAULT NULL,
  `offer_id` bigint(20) DEFAULT NULL,
  `amount` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `period` int(11) DEFAULT NULL,
  `unit` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `started_at` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `end_at` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `type` enum('start','recurring','cancel') COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `transactions`
--

LOCK TABLES `transactions` WRITE;
/*!40000 ALTER TABLE `transactions` DISABLE KEYS */;
/*!40000 ALTER TABLE `transactions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `customer_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `membership_id` int(11) DEFAULT NULL,
  `membership_expired_at` bigint(20) DEFAULT NULL,
  `subscription_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `subscription_price` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `subscription_active` tinyint(1) DEFAULT NULL,
  `last_payment_intent` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `referral_id` bigint(20) DEFAULT NULL,
  `signup_refer` bigint(20) DEFAULT NULL,
  `upgraded` tinyint(1) NOT NULL DEFAULT 0,
  `active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `withdrawals`
--

DROP TABLE IF EXISTS `withdrawals`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `withdrawals` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) NOT NULL,
  `amount` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `country` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `currency` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `holder_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `bank_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `routing_number` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `account_number` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `iban` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('pending','verified','in-progress','completed','canceled','rejected') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `reason` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `withdrawals`
--

LOCK TABLES `withdrawals` WRITE;
/*!40000 ALTER TABLE `withdrawals` DISABLE KEYS */;
/*!40000 ALTER TABLE `withdrawals` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2023-02-19  1:16:02
