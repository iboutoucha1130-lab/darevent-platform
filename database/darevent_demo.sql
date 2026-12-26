-- MySQL dump 10.13  Distrib 8.4.3, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: marocwedding
-- ------------------------------------------------------
-- Server version	8.4.3

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `avis`
--

DROP TABLE IF EXISTS `avis`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `avis` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `couple_id` bigint unsigned NOT NULL,
  `prestataire_id` bigint unsigned NOT NULL,
  `note_globale` tinyint unsigned NOT NULL,
  `note_qualite` tinyint unsigned DEFAULT NULL,
  `note_ponctualite` tinyint unsigned DEFAULT NULL,
  `note_service` tinyint unsigned DEFAULT NULL,
  `note_qualite_prix` tinyint unsigned DEFAULT NULL,
  `commentaire` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `reponse_prestataire` text COLLATE utf8mb4_unicode_ci,
  `date_evenement` date DEFAULT NULL,
  `verifie` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `avis_couple_id_foreign` (`couple_id`),
  KEY `avis_prestataire_id_index` (`prestataire_id`),
  KEY `avis_verifie_index` (`verifie`),
  CONSTRAINT `avis_couple_id_foreign` FOREIGN KEY (`couple_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `avis_prestataire_id_foreign` FOREIGN KEY (`prestataire_id`) REFERENCES `prestataires` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `cache`
--

DROP TABLE IF EXISTS `cache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `cache_locks`
--

DROP TABLE IF EXISTS `cache_locks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_locks_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `conversations_ia`
--

DROP TABLE IF EXISTS `conversations_ia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `conversations_ia` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned DEFAULT NULL,
  `session_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('user','assistant') COLLATE utf8mb4_unicode_ci NOT NULL,
  `contenu` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokens_utilises` int DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `conversations_ia_user_id_session_id_index` (`user_id`,`session_id`),
  KEY `conversations_ia_session_id_index` (`session_id`),
  CONSTRAINT `conversations_ia_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `devis`
--

DROP TABLE IF EXISTS `devis`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `devis` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `couple_id` bigint unsigned NOT NULL,
  `prestataire_id` bigint unsigned NOT NULL,
  `formule_id` bigint unsigned DEFAULT NULL,
  `date_evenement` date NOT NULL,
  `nb_invites` int NOT NULL,
  `lieu_prestation` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `message` text COLLATE utf8mb4_unicode_ci,
  `montant_estime` decimal(10,2) DEFAULT NULL,
  `montant_propose` decimal(10,2) DEFAULT NULL,
  `statut` enum('en_attente','repondu','accepte','refuse','expire') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'en_attente',
  `reponse_prestataire` text COLLATE utf8mb4_unicode_ci,
  `date_reponse` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `devis_formule_id_foreign` (`formule_id`),
  KEY `devis_couple_id_index` (`couple_id`),
  KEY `devis_prestataire_id_index` (`prestataire_id`),
  KEY `devis_statut_index` (`statut`),
  KEY `devis_date_evenement_index` (`date_evenement`),
  CONSTRAINT `devis_couple_id_foreign` FOREIGN KEY (`couple_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `devis_formule_id_foreign` FOREIGN KEY (`formule_id`) REFERENCES `formules` (`id`) ON DELETE SET NULL,
  CONSTRAINT `devis_prestataire_id_foreign` FOREIGN KEY (`prestataire_id`) REFERENCES `prestataires` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `disponibilites`
--

DROP TABLE IF EXISTS `disponibilites`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `disponibilites` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `prestataire_id` bigint unsigned NOT NULL,
  `date` date NOT NULL,
  `statut` enum('libre','reserve','bloque') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'libre',
  `devis_id` bigint unsigned DEFAULT NULL,
  `note` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `disponibilites_prestataire_id_date_unique` (`prestataire_id`,`date`),
  KEY `disponibilites_devis_id_foreign` (`devis_id`),
  KEY `disponibilites_date_index` (`date`),
  KEY `disponibilites_statut_index` (`statut`),
  CONSTRAINT `disponibilites_devis_id_foreign` FOREIGN KEY (`devis_id`) REFERENCES `devis` (`id`) ON DELETE SET NULL,
  CONSTRAINT `disponibilites_prestataire_id_foreign` FOREIGN KEY (`prestataire_id`) REFERENCES `prestataires` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `favoris`
--

DROP TABLE IF EXISTS `favoris`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `favoris` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `couple_id` bigint unsigned NOT NULL,
  `prestataire_id` bigint unsigned NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `favoris_couple_id_prestataire_id_unique` (`couple_id`,`prestataire_id`),
  KEY `favoris_prestataire_id_foreign` (`prestataire_id`),
  CONSTRAINT `favoris_couple_id_foreign` FOREIGN KEY (`couple_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `favoris_prestataire_id_foreign` FOREIGN KEY (`prestataire_id`) REFERENCES `prestataires` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `formules`
--

DROP TABLE IF EXISTS `formules`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `formules` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `traiteur_id` bigint unsigned NOT NULL,
  `nom` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `prix_par_personne` decimal(10,2) NOT NULL,
  `type` enum('cocktail','diner_traditionnel','gastronomique','buffet','pack_inclus') COLLATE utf8mb4_unicode_ci NOT NULL,
  `contenu` json DEFAULT NULL,
  `duree_minutes` int DEFAULT NULL,
  `min_personnes` int NOT NULL,
  `ordre_affichage` int NOT NULL DEFAULT '0',
  `actif` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `formules_traiteur_id_index` (`traiteur_id`),
  KEY `formules_actif_index` (`actif`),
  CONSTRAINT `formules_traiteur_id_foreign` FOREIGN KEY (`traiteur_id`) REFERENCES `traiteurs` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `job_batches`
--

DROP TABLE IF EXISTS `job_batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` smallint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `pack_items`
--

DROP TABLE IF EXISTS `pack_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pack_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `pack_id` bigint unsigned NOT NULL,
  `type_prestataire` enum('salle','traiteur','photographe','dj','negafa','decorateur','voiture') COLLATE utf8mb4_unicode_ci NOT NULL,
  `prestataire_id` bigint unsigned DEFAULT NULL,
  `description` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `pack_items_prestataire_id_foreign` (`prestataire_id`),
  KEY `pack_items_pack_id_index` (`pack_id`),
  CONSTRAINT `pack_items_pack_id_foreign` FOREIGN KEY (`pack_id`) REFERENCES `packs` (`id`) ON DELETE CASCADE,
  CONSTRAINT `pack_items_prestataire_id_foreign` FOREIGN KEY (`prestataire_id`) REFERENCES `prestataires` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `packs`
--

DROP TABLE IF EXISTS `packs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `packs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `nom` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `type` enum('essentiel','confort','premium','sur_mesure') COLLATE utf8mb4_unicode_ci NOT NULL,
  `reduction_pct` decimal(5,2) NOT NULL DEFAULT '0.00',
  `prix_min` decimal(10,2) NOT NULL,
  `prix_max` decimal(10,2) NOT NULL,
  `nb_invites_min` int NOT NULL,
  `nb_invites_max` int NOT NULL,
  `populaire` tinyint(1) NOT NULL DEFAULT '0',
  `ordre_affichage` int NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `packs_type_index` (`type`),
  KEY `packs_populaire_index` (`populaire`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `password_reset_tokens`
--

DROP TABLE IF EXISTS `password_reset_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `personal_access_tokens`
--

DROP TABLE IF EXISTS `personal_access_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `personal_access_tokens` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint unsigned NOT NULL,
  `name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  KEY `personal_access_tokens_expires_at_index` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `photos`
--

DROP TABLE IF EXISTS `photos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `photos` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `prestataire_id` bigint unsigned NOT NULL,
  `chemin` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `legende` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ordre` int NOT NULL DEFAULT '0',
  `type` enum('principale','galerie','plat','salle_interieur','salle_exterieur') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'galerie',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `photos_prestataire_id_index` (`prestataire_id`),
  KEY `photos_type_index` (`type`),
  CONSTRAINT `photos_prestataire_id_foreign` FOREIGN KEY (`prestataire_id`) REFERENCES `prestataires` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `prestataires`
--

DROP TABLE IF EXISTS `prestataires`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `prestataires` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `type` enum('salle','traiteur','photographe','dj','negafa','decorateur','henne_coiffure','voiture') COLLATE utf8mb4_unicode_ci NOT NULL,
  `nom_etablissement` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `ville_principale` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `adresse` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `annee_creation` year DEFAULT NULL,
  `statut_verifie` tinyint(1) NOT NULL DEFAULT '0',
  `certificat_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `note_moyenne` decimal(3,2) NOT NULL DEFAULT '0.00',
  `nb_vues` int NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `prestataires_user_id_unique` (`user_id`),
  KEY `prestataires_type_index` (`type`),
  KEY `prestataires_ville_principale_index` (`ville_principale`),
  KEY `prestataires_statut_verifie_index` (`statut_verifie`),
  CONSTRAINT `prestataires_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `salles`
--

DROP TABLE IF EXISTS `salles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `salles` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `prestataire_id` bigint unsigned NOT NULL,
  `quartier` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `latitude` decimal(10,7) NOT NULL,
  `longitude` decimal(10,7) NOT NULL,
  `capacite_min` int NOT NULL,
  `capacite_max` int NOT NULL,
  `prix_journee` decimal(10,2) DEFAULT NULL,
  `prix_soiree` decimal(10,2) DEFAULT NULL,
  `prix_weekend` decimal(10,2) DEFAULT NULL,
  `nb_parking` int NOT NULL DEFAULT '0',
  `services_inclus` json DEFAULT NULL,
  `traiteur_libre` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `salles_prestataire_id_unique` (`prestataire_id`),
  KEY `salles_latitude_longitude_index` (`latitude`,`longitude`),
  KEY `salles_capacite_max_index` (`capacite_max`),
  CONSTRAINT `salles_prestataire_id_foreign` FOREIGN KEY (`prestataire_id`) REFERENCES `prestataires` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `traiteurs`
--

DROP TABLE IF EXISTS `traiteurs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `traiteurs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `prestataire_id` bigint unsigned NOT NULL,
  `type_cuisine` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `min_personnes` int NOT NULL,
  `ratio_service` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `zones_couverture` json DEFAULT NULL,
  `options_speciales` json DEFAULT NULL,
  `delai_min_jours` int NOT NULL DEFAULT '30',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `traiteurs_prestataire_id_unique` (`prestataire_id`),
  KEY `traiteurs_type_cuisine_index` (`type_cuisine`),
  CONSTRAINT `traiteurs_prestataire_id_foreign` FOREIGN KEY (`prestataire_id`) REFERENCES `prestataires` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prenom` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('couple','prestataire','admin') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'couple',
  `telephone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ville` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `date_mariage` date DEFAULT NULL,
  `prenom_conjoint` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping routines for database 'marocwedding'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-26  7:21:11
-- MySQL dump 10.13  Distrib 8.4.3, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: marocwedding
-- ------------------------------------------------------
-- Server version	8.4.3

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Dumping data for table `avis`
--

LOCK TABLES `avis` WRITE;
/*!40000 ALTER TABLE `avis` DISABLE KEYS */;
INSERT INTO `avis` VALUES (1,2,1,5,5,5,5,4,'Un cadre magique à la Palmeraie, les jardins illuminés ont émerveillé tous nos invités.','Merci infiniment pour votre confiance, ce fut un honneur de vous accueillir.','2026-07-11',1,'2026-07-20 09:00:00','2026-07-22 13:00:00'),(2,3,1,5,5,5,5,5,'Organisation fluide, climatisation impeccable et parking très facile d\'accès.',NULL,'2026-08-15',1,'2026-08-22 10:00:00','2026-08-22 10:00:00'),(3,4,1,4,4,4,5,4,'Très belle salle spacieuse et équipe disponible. Un peu d\'attente lors de l\'installation des prestataires.','Merci pour votre retour constructif, nous avons renforcé la coordination logistique.','2026-09-05',1,'2026-09-12 08:00:00','2026-09-14 15:00:00'),(4,3,2,5,5,5,4,5,'Le bassin miroir au coucher du soleil est superbe. Parfait pour une réception chic.',NULL,'2026-06-20',1,'2026-06-28 09:00:00','2026-06-28 09:00:00'),(5,5,2,4,4,4,4,4,'Très bon rapport qualité-prix pour Marrakech et salle facile à décorer.',NULL,'2026-09-19',1,'2026-09-25 15:00:00','2026-09-25 15:00:00'),(6,2,3,5,5,5,5,5,'Service voiturier irréprochable et architecture magnifique dans un quartier très calme.','Merci beaucoup pour ce témoignage chaleureux.','2026-05-16',1,'2026-05-24 09:00:00','2026-05-26 11:00:00'),(7,4,3,5,5,5,5,4,'Une adresse sûre à Casablanca, tout était prêt bien avant l\'arrivée de la famille.',NULL,'2026-10-03',1,'2026-10-10 18:00:00','2026-10-10 18:00:00'),(8,2,4,4,4,4,4,4,'Espace lumineux et bien situé près de la Corniche, idéal pour un mariage de taille moyenne.',NULL,'2026-04-18',1,'2026-04-25 09:00:00','2026-04-25 09:00:00'),(9,4,5,5,5,5,5,5,'La pelouse privée à Souissi est splendide et l\'acoustique intérieure est excellente.',NULL,'2026-06-13',1,'2026-06-21 10:00:00','2026-06-21 10:00:00'),(10,3,5,4,5,4,4,4,'Prestation très élégante et équipe discrète tout au long de la soirée.',NULL,'2026-10-17',1,'2026-10-25 14:00:00','2026-10-25 14:00:00'),(11,5,6,5,5,5,5,5,'Très belle kasbah moderne à Founty avec éclairage chaleureux et grand parking.','Au plaisir de vous revoir pour vos prochains événements familiaux.','2026-07-04',1,'2026-07-12 08:00:00','2026-07-13 17:00:00'),(12,2,6,4,4,4,4,5,'Rapport qualité-prix remarquable à Agadir, personnel attentif.',NULL,'2026-08-29',0,'2026-09-05 15:00:00','2026-09-05 15:00:00'),(13,4,7,5,5,5,5,5,'Magnifique terrasse aménagée et salons très confortables pour nos invités venus de loin.',NULL,'2026-08-08',1,'2026-08-15 10:00:00','2026-08-15 10:00:00'),(14,3,8,4,4,4,4,5,'Beaucoup de charme fassi et un budget très raisonnable pour une cérémonie intime.',NULL,'2026-05-30',1,'2026-06-06 09:00:00','2026-06-06 09:00:00'),(15,3,9,5,5,5,5,5,'La pastilla aux fruits de mer et le méchoui étaient exceptionnels. Service synchronisé à la perfection.','Un grand merci de toute la brigade de Dar Ziyafa.','2026-08-15',1,'2026-08-22 11:00:00','2026-08-23 14:00:00'),(16,2,9,5,5,5,5,4,'Présentation des plats digne d\'un palais, nos convives en parlent encore.',NULL,'2026-07-11',1,'2026-07-20 10:00:00','2026-07-20 10:00:00'),(17,5,9,5,5,5,5,5,'Rien à redire : finesse des pâtisseries, ponctualité et écoute du début à la fin.',NULL,'2026-10-10',1,'2026-10-18 10:00:00','2026-10-18 10:00:00'),(18,3,10,5,5,5,5,5,'Véritable cuisine fassie authentique, le tajine aux coings était un délice.',NULL,'2026-05-30',1,'2026-06-07 09:00:00','2026-06-07 09:00:00'),(19,4,10,4,5,4,4,4,'Plats délicieux et généreux, très belle équipe de serveurs.',NULL,'2026-09-12',1,'2026-09-19 09:00:00','2026-09-19 09:00:00'),(20,2,11,5,5,5,5,5,'Le dîner fusion a conquis toutes les générations. Dressages superbes.','Merci à vous deux pour ce merveilleux retour.','2026-05-16',1,'2026-05-24 11:00:00','2026-05-25 08:00:00'),(21,5,11,4,4,4,5,4,'Cocktail d\'accueil très varié et belle créativité dans les verrines.',NULL,'2026-07-25',1,'2026-08-01 09:00:00','2026-08-01 09:00:00'),(22,4,12,5,5,5,5,4,'Prestation haut de gamme, maîtrise totale du timing pour 300 convives.',NULL,'2026-06-13',1,'2026-06-21 14:00:00','2026-06-21 14:00:00'),(23,5,13,5,5,5,5,5,'Produits d\'Agadir ultra frais, amlou maison exceptionnel et méchoui parfait.',NULL,'2026-07-04',1,'2026-07-12 10:00:00','2026-07-12 10:00:00'),(24,3,13,4,4,4,4,5,'Très généreux et abordable, nos invités ont adoré le bar à thé.',NULL,'2026-09-26',1,'2026-10-03 10:00:00','2026-10-03 10:00:00'),(25,4,14,4,4,4,4,4,'Saveurs du Nord authentiques et très belle table de pâtisseries tangéroises.',NULL,'2026-08-08',1,'2026-08-16 09:00:00','2026-08-16 09:00:00'),(26,3,15,5,5,5,5,5,'Qualité de prise de vue remarquable et album cuir reçu très rapidement.',NULL,'2026-08-15',1,'2026-09-02 09:00:00','2026-09-02 09:00:00'),(27,4,16,5,5,5,5,5,'Collection de caftans splendide et organisation traditionnelle irréprochable.',NULL,'2026-06-13',1,'2026-06-22 09:00:00','2026-06-22 09:00:00'),(28,2,17,4,4,4,4,4,'Compositions florales fraîches et harmonieuses tout au long de la salle.',NULL,'2026-05-16',1,'2026-05-25 09:00:00','2026-05-25 09:00:00'),(29,4,18,5,5,5,5,5,'Sonorisation puissante et claire, transitions musicales parfaitement dosées.',NULL,'2026-06-13',1,'2026-06-22 11:00:00','2026-06-22 11:00:00'),(30,2,19,4,4,4,4,4,'Véhicule impeccable, très ponctuel et décoration florale assortie.',NULL,'2026-05-16',1,'2026-05-25 13:00:00','2026-05-25 13:00:00');
/*!40000 ALTER TABLE `avis` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `conversations_ia`
--

LOCK TABLES `conversations_ia` WRITE;
/*!40000 ALTER TABLE `conversations_ia` DISABLE KEYS */;
INSERT INTO `conversations_ia` VALUES (1,2,'demo-session-salma-01','user','Quel budget prévoir pour un mariage de 280 invités à Casablanca avec salle et traiteur fusion ?',24,'2026-12-08 09:00:00'),(2,2,'demo-session-salma-01','assistant','Pour 280 invités à Casablanca, comptez environ 34 000 à 58 000 MAD pour la salle en soirée et 390 à 620 MAD par personne pour un traiteur fusion, soit un budget global salle + traiteur compris entre 145 000 et 230 000 MAD hors décoration.',68,'2026-12-08 09:00:08'),(3,3,'demo-session-amine-01','user','Quelle période conseilles-tu pour un mariage à Marrakech en extérieur ?',15,'2026-12-05 12:30:00'),(4,3,'demo-session-amine-01','assistant','Les périodes idéales à Marrakech pour une réception en extérieur sont avril-juin et fin septembre-novembre, lorsque les soirées sont douces et agréables dans les jardins de la Palmeraie ou de l\'Agdal.',52,'2026-12-05 12:30:06');
/*!40000 ALTER TABLE `conversations_ia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `devis`
--

LOCK TABLES `devis` WRITE;
/*!40000 ALTER TABLE `devis` DISABLE KEYS */;
INSERT INTO `devis` VALUES (1,2,3,NULL,'2027-07-17',280,'Villa Dar Anfa, Casablanca','Nous souhaitons réserver la salle principale et le jardin pour notre réception du soir.',58000.00,55000.00,'accepte','Nous confirmons la disponibilité pour le 17 juillet 2027 avec une remise de bienvenue.','2026-12-10 14:30:00','2026-12-08 09:15:00','2026-12-12 18:00:00'),(2,2,11,8,'2027-07-17',280,'Villa Dar Anfa, Casablanca','Intéressés par le Dîner Fusion Casablanca pour 280 personnes avec option sans gluten pour 10 invités.',173600.00,166000.00,'repondu','Offre ajustée avec dégustation offerte pour 4 personnes en février 2027.','2026-12-15 11:20:00','2026-12-11 16:40:00','2026-12-15 11:20:00'),(3,3,1,NULL,'2027-06-12',350,'Palais des Oliviers, Marrakech','Réception complète avec accueil dans le patio et dîner en salle principale.',52000.00,50000.00,'accepte','Date bloquée après confirmation. Visite technique prévue en janvier.','2026-12-07 10:00:00','2026-12-05 13:20:00','2026-12-09 17:10:00'),(4,3,9,3,'2027-06-12',350,'Palais des Oliviers, Marrakech','Merci de nous préciser si le service de fin de soirée pour le thé est inclus.',238000.00,NULL,'en_attente',NULL,NULL,'2026-12-20 19:00:00','2026-12-20 19:00:00'),(5,4,5,NULL,'2027-09-25',220,'Riad des Ambassadeurs, Rabat','Mariage prévu en soirée avec une petite cérémonie d\'accueil sur la pelouse.',48000.00,45500.00,'repondu','Disponible à cette date. La mise à disposition de la pelouse est incluse dans la proposition.','2026-12-18 15:45:00','2026-12-16 10:30:00','2026-12-18 15:45:00'),(6,4,12,10,'2027-09-25',220,'Riad des Ambassadeurs, Rabat','Demande pour le Menu Prestige Ambassade.',158400.00,NULL,'refuse','Nous sommes malheureusement complets sur le week-end du 25 septembre 2027.','2026-12-19 09:30:00','2026-12-17 12:15:00','2026-12-19 09:30:00'),(7,5,6,NULL,'2027-05-08',180,'Kasbah Souss Prestige, Agadir','Nous aimerions visiter la salle et vérifier la capacité du parking pour 180 invités.',31000.00,NULL,'en_attente',NULL,NULL,'2026-12-21 14:10:00','2026-12-21 14:10:00'),(8,5,13,13,'2026-10-18',160,'Agadir','Ancienne demande pour un événement initialement envisagé en octobre 2026.',57600.00,55000.00,'expire','Offre arrivée à échéance sans confirmation.','2026-09-10 09:00:00','2026-09-05 10:00:00','2026-10-19 00:00:00');
/*!40000 ALTER TABLE `devis` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `disponibilites`
--

LOCK TABLES `disponibilites` WRITE;
/*!40000 ALTER TABLE `disponibilites` DISABLE KEYS */;
INSERT INTO `disponibilites` VALUES (1,1,'2027-06-12','reserve',3,'Mariage Amine & Kenza','2026-12-09 17:15:00','2026-12-09 17:15:00'),(2,1,'2027-06-19','bloque',NULL,'Entretien annuel du jardin','2026-12-10 09:00:00','2026-12-10 09:00:00'),(3,1,'2027-06-26','libre',NULL,'Créneau disponible','2026-12-10 09:00:00','2026-12-10 09:00:00'),(4,2,'2027-07-03','reserve',NULL,'Réception privée confirmée','2026-12-11 10:00:00','2026-12-11 10:00:00'),(5,2,'2027-07-10','libre',NULL,NULL,'2026-12-11 10:00:00','2026-12-11 10:00:00'),(6,3,'2027-07-17','reserve',1,'Mariage Salma & Youssef','2026-12-12 18:05:00','2026-12-12 18:05:00'),(7,3,'2027-07-24','bloque',NULL,'Événement corporate','2026-12-12 18:05:00','2026-12-12 18:05:00'),(8,4,'2027-08-07','libre',NULL,NULL,'2026-12-12 18:10:00','2026-12-12 18:10:00'),(9,5,'2027-09-25','libre',5,'Option posée suite au devis #5','2026-12-18 15:50:00','2026-12-18 15:50:00'),(10,6,'2027-05-08','libre',NULL,NULL,'2026-12-19 10:00:00','2026-12-19 10:00:00'),(11,7,'2027-08-14','reserve',NULL,'Mariage estival Tanger','2026-12-19 11:00:00','2026-12-19 11:00:00'),(12,8,'2027-05-22','libre',NULL,NULL,'2026-12-19 11:05:00','2026-12-19 11:05:00'),(13,9,'2027-06-12','libre',4,'En attente de confirmation devis #4','2026-12-20 19:05:00','2026-12-20 19:05:00'),(14,11,'2027-07-17','reserve',2,'Pré-réservation Salma & Youssef','2026-12-15 11:25:00','2026-12-15 11:25:00');
/*!40000 ALTER TABLE `disponibilites` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `favoris`
--

LOCK TABLES `favoris` WRITE;
/*!40000 ALTER TABLE `favoris` DISABLE KEYS */;
INSERT INTO `favoris` VALUES (1,2,1,'2026-12-06 11:00:00'),(2,2,3,'2026-12-06 11:05:00'),(3,2,11,'2026-12-07 14:20:00'),(4,3,1,'2026-12-04 10:10:00'),(5,3,9,'2026-12-04 10:15:00'),(6,3,15,'2026-12-04 10:25:00'),(7,4,5,'2026-12-10 17:00:00'),(8,4,12,'2026-12-10 17:05:00'),(9,4,17,'2026-12-10 17:20:00'),(10,5,6,'2026-12-15 09:40:00'),(11,5,13,'2026-12-15 09:45:00');
/*!40000 ALTER TABLE `favoris` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `formules`
--

LOCK TABLES `formules` WRITE;
/*!40000 ALTER TABLE `formules` DISABLE KEYS */;
INSERT INTO `formules` VALUES (1,1,'Cocktail d\'Accueil Marrakech','Sélection raffinée de bouchées salées, dattes fourrées, lait parfumé à la fleur d\'oranger et jus pressés.',220.00,'cocktail','[\"Lait et dattes Majhoul\", \"Briouates assorties\", \"Mini pastillas poulet\", \"Jus d\'orange et amande\", \"Thé à la menthe et sablés\"]',90,100,1,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(2,1,'Dîner Traditionnel Ziyafa','Grand dîner assis en trois temps servi dans des plats en argent ciselé.',450.00,'diner_traditionnel','[\"Pastilla royale aux fruits de mer\", \"Tajine d\'agneau aux pruneaux et amandes\", \"Salade de fruits de saison\", \"Pâtisseries marocaines fines\", \"Thé à la menthe\"]',240,120,2,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(3,1,'Banquet Royal Gastronomique','Expérience signature complète avec accueil royal, double plat d\'exception, pièce montée et service VIP.',680.00,'gastronomique','[\"Cocktail d\'accueil premium\", \"Pastilla pigeon ou fruits de mer\", \"Méchoui d\'agneau rôti et légumes glacés\", \"Desserts glacés et corne de gazelle\", \"Animation thé à la menthe\"]',300,150,3,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(4,2,'Buffet Réception Fassi','Buffet chaud et froid abondant inspiré des grandes maisons de Fès.',340.00,'buffet','[\"Assortiment de salades marocaines\", \"Mini tajines variés\", \"Brochettes marinées\", \"Pâtisseries au miel\", \"Thé et infusions\"]',180,80,1,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(5,2,'Menu Impérial de Fès','Menu traditionnel fidèle au patrimoine fassi avec cuisson lente et épices torréfiées.',480.00,'diner_traditionnel','[\"Pastilla fassie poulet-amandes\", \"Tajine veau aux coings caramélisés\", \"Corbeille de fruits\", \"Kaab el ghazal et briouates\", \"Thé impérial\"]',240,100,2,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(6,2,'Pack Complet Mariage Fassi','Prestation intégrale incluant cocktail, dîner impérial, nappage, porcelaine et brigade dédiée.',560.00,'pack_inclus','[\"Accueil dattes et lait\", \"Cocktail salé et sucré\", \"Dîner 3 services\", \"Arts de la table complets\", \"Service de fin de soirée\"]',320,150,3,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(7,3,'Cocktail Lounge & Amuse-Bouches','Verrines contemporaines, bouchées méditerranéennes et bar à mocktails sans alcool.',260.00,'cocktail','[\"Verrines de saumon et agrumes\", \"Mini burgers gourmet\", \"Briouates fromage et herbes\", \"Mocktails maison\", \"Mignardises\"]',120,120,1,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(8,3,'Dîner Fusion Casablanca','Menu gastronomique moderne à l\'assiette alliant saveurs marocaines et techniques françaises.',620.00,'gastronomique','[\"Velouté safran et gambas\", \"Pastilla revisitée croustillante\", \"Souris d\'agneau confite 12h\", \"Entremet fleur d\'oranger et pistache\", \"Café et mignardises\"]',270,120,2,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(9,3,'Buffet Maritime & Grillades','Atelier plancha poissons frais, salades du marché et desserts légers.',390.00,'buffet','[\"Bar à salades méditerranéennes\", \"Poissons grillés à la minute\", \"Riz safrané aux fruits de mer\", \"Salade d\'oranges à la cannelle\"]',180,100,3,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(10,4,'Menu Prestige Ambassade','Service haute gastronomie avec maître d\'hôtel, vaisselle fine et pièce montée artisanale.',720.00,'gastronomique','[\"Canapés prestige\", \"Pastilla royale homard et cabillaud\", \"Filet de bœuf sauce morilles\", \"Pièce montée macarons et fruits\", \"Thé et pâtisseries royales\"]',300,150,1,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(11,4,'Dîner Classique Rbati','Grands classiques de la table marocaine présentés avec élégance et sobriété.',440.00,'diner_traditionnel','[\"Salade royale rbati\", \"Poulet fermier aux citrons confits et olives\", \"Épaule d\'agneau rôtie\", \"Fruits frais et gâteaux marocains\"]',240,100,2,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(12,4,'Cocktail Soirée Moderne','Idéal pour réception de fiançailles ou Henné chic.',240.00,'cocktail','[\"Feuilletés salés\", \"Brochettes miniatures\", \"Fontaine de jus frais\", \"Assortiment sucré\"]',90,100,3,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(13,5,'Festin du Souss & Méchoui','Célébration authentique du Sud autour du méchoui doré et des produits de la région.',360.00,'diner_traditionnel','[\"Amlou artisanal et pain chaud\", \"Tajine au poulet beldi et safran de Taliouine\", \"Méchoui d\'agneau\", \"Fruits de saison et thé au safran\"]',240,80,1,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(14,5,'Buffet Côtier d\'Agadir','Buffet frais mettant à l\'honneur la pêche du jour et les saveurs estivales.',320.00,'buffet','[\"Salades fraîches et avocats\", \"Fritto misto et brochettes de lotte\", \"Couscous aux sept légumes\", \"Verrines aux fruits\"]',180,60,2,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(15,5,'Formule Mariage Clé en Main','Repas complet, boissons, serveurs, tables rondes nappées et chaises habillées.',460.00,'pack_inclus','[\"Accueil traditionnel\", \"Cocktail salé\", \"Dîner 2 plats + dessert\", \"Mobilier et nappage\", \"Service complet jusqu\'à 4h\"]',300,100,3,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(16,6,'Cocktail Andalou & Jus Frais','Bouchées parfumées du Nord et assortiment de pâtisseries aux amandes.',230.00,'cocktail','[\"Mini pastillas fruits de mer\", \"Tartelettes salées\", \"Jus d\'avocat et d\'amandes\", \"Gâteaux tangérois\"]',90,80,1,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(17,6,'Dîner Chamali Traditionnel','Recettes typiques de Tanger et Tétouan servies dans la plus pure tradition d\'accueil.',420.00,'diner_traditionnel','[\"Pastilla du Nord aux fruits de mer\", \"Veau aux pruneaux et abricots\", \"Salade exotique\", \"Pâtisseries et thé à la menthe\"]',240,100,2,1,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(18,6,'Table Gastronomique du Détroit','Créations originales entre mer et tradition marocaine avec dressage floral raffiné.',590.00,'gastronomique','[\"Amuse-bouche marin\", \"Pastilla croustillante au crabe et crevettes\", \"Carré d\'agneau en croûte d\'herbes\", \"Assiette gourmande amande-pistache\"]',270,120,3,1,'2026-12-01 12:00:00','2026-12-20 15:00:00');
/*!40000 ALTER TABLE `formules` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES (1,'0001_01_01_000000_create_users_table',1),(2,'0001_01_01_000001_create_cache_table',1),(3,'0001_01_01_000002_create_jobs_table',1),(4,'2026_04_25_141103_modify_users_table_for_marocwedding',1),(5,'2026_04_25_141107_create_prestataires_table',1),(6,'2026_04_25_141113_create_salles_table',1),(7,'2026_04_25_141119_create_traiteurs_table',1),(8,'2026_04_25_141125_create_formules_table',1),(9,'2026_04_25_141130_create_packs_table',1),(10,'2026_04_25_141135_create_pack_items_table',1),(11,'2026_04_25_141141_create_devis_table',1),(12,'2026_04_25_141147_create_disponibilites_table',1),(13,'2026_04_25_141151_create_avis_table',1),(14,'2026_04_25_141156_create_favoris_table',1),(15,'2026_04_25_141203_create_photos_table',1),(16,'2026_04_25_141209_create_conversations_ia_table',1),(17,'2026_04_26_135426_create_personal_access_tokens_table',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `pack_items`
--

LOCK TABLES `pack_items` WRITE;
/*!40000 ALTER TABLE `pack_items` DISABLE KEYS */;
INSERT INTO `pack_items` VALUES (1,1,'salle',8,'Location soirée avec patio traditionnel et loge privée','2026-12-01 13:00:00','2026-12-20 15:00:00'),(2,1,'traiteur',13,'Dîner traditionnel complet et service de salle','2026-12-01 13:00:00','2026-12-20 15:00:00'),(3,1,'photographe',15,'Couverture photo de la cérémonie et du dîner','2026-12-01 13:00:00','2026-12-20 15:00:00'),(4,2,'salle',2,'Salle vitrée et terrasse face au bassin miroir','2026-12-01 13:00:00','2026-12-20 15:00:00'),(5,2,'traiteur',10,'Menu impérial 3 services avec cocktail d\'accueil','2026-12-01 13:00:00','2026-12-20 15:00:00'),(6,2,'decorateur',17,'Compositions florales, centres de table et éclairage doux','2026-12-01 13:00:00','2026-12-20 15:00:00'),(7,2,'dj',18,'Sonorisation complète et animation musicale de la soirée','2026-12-01 13:00:00','2026-12-20 15:00:00'),(8,2,'photographe',15,'Pack photo et vidéo montage long format','2026-12-01 13:00:00','2026-12-20 15:00:00'),(9,3,'salle',1,'Privatisation du palais, des jardins et du parking gardé','2026-12-01 13:00:00','2026-12-20 15:00:00'),(10,3,'traiteur',9,'Banquet royal gastronomique et brigade dédiée','2026-12-01 13:00:00','2026-12-20 15:00:00'),(11,3,'negafa',16,'Tenues traditionnelles, parures et accompagnement complet','2026-12-01 13:00:00','2026-12-20 15:00:00'),(12,3,'decorateur',17,'Scénographie florale monumentale et nappages brodés','2026-12-01 13:00:00','2026-12-20 15:00:00'),(13,3,'photographe',15,'Équipe complète photo, cinéma et album artisanal','2026-12-01 13:00:00','2026-12-20 15:00:00'),(14,3,'dj',18,'Son concert, lumières architecturales et set personnalisé','2026-12-01 13:00:00','2026-12-20 15:00:00'),(15,3,'voiture',19,'Berline de prestige avec chauffeur et décoration florale','2026-12-01 13:00:00','2026-12-20 15:00:00'),(16,4,'salle',3,'Privatisation villa et jardins selon votre cahier des charges','2026-12-01 13:00:00','2026-12-20 15:00:00'),(17,4,'traiteur',11,'Menu gastronomique sur mesure avec séance de dégustation','2026-12-01 13:00:00','2026-12-20 15:00:00'),(18,4,'decorateur',17,'Direction artistique et scénographie personnalisée','2026-12-01 13:00:00','2026-12-20 15:00:00'),(19,4,'voiture',19,'Mise à disposition voiture avec chauffeur pour toute la journée','2026-12-01 13:00:00','2026-12-20 15:00:00');
/*!40000 ALTER TABLE `pack_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `packs`
--

LOCK TABLES `packs` WRITE;
/*!40000 ALTER TABLE `packs` DISABLE KEYS */;
INSERT INTO `packs` VALUES (1,'Pack Essentiel Intime','L\'essentiel pour organiser un mariage chaleureux et maîtrisé : salle élégante, traiteur de confiance et reportage photo.','essentiel',8.00,65000.00,95000.00,60,150,0,1,'2026-12-01 13:00:00','2026-12-20 15:00:00'),(2,'Pack Confort Élégance','L\'équilibre parfait entre confort, décoration florale sur mesure, ambiance musicale et cuisine gastronomique.','confort',12.00,110000.00,165000.00,150,300,1,2,'2026-12-01 13:00:00','2026-12-20 15:00:00'),(3,'Pack Premium Mille et Une Nuits','Une expérience complète et prestigieuse réunissant lieu d\'exception, gastronomie royale, negafa, décoration, photo, DJ et voiture de luxe.','premium',15.00,190000.00,320000.00,250,600,1,3,'2026-12-01 13:00:00','2026-12-20 15:00:00'),(4,'Pack Sur-Mesure Destination','Formule flexible conçue pour les couples souhaitant composer librement leur mariage à Marrakech, Casablanca ou Rabat.','sur_mesure',10.00,150000.00,450000.00,100,500,0,4,'2026-12-01 13:00:00','2026-12-20 15:00:00');
/*!40000 ALTER TABLE `packs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `photos`
--

LOCK TABLES `photos` WRITE;
/*!40000 ALTER TABLE `photos` DISABLE KEYS */;
INSERT INTO `photos` VALUES (1,1,'photos/salle-01-palais-oliviers-principale.jpg','Grande salle vide ornée de zellige artisanal',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(2,1,'photos/salle-01-palais-oliviers-exterieur.jpg','Patio et jardin d\'oliviers illuminés',2,'salle_exterieur','2026-12-26 07:05:23','2026-12-26 07:05:23'),(3,2,'photos/salle-02-domaine-menara-principale.jpg','Pavillon vitré donnant sur le bassin miroir',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(4,2,'photos/salle-02-domaine-menara-interieur.jpg','Espace de réception contemporain vide',2,'salle_interieur','2026-12-26 07:05:23','2026-12-26 07:05:23'),(5,3,'photos/salle-03-villa-dar-anfa-principale.jpg','Grande salle de bal lumineuse aménagée',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(6,3,'photos/salle-03-villa-dar-anfa-exterieur.jpg','Jardin paysager de la villa au crépuscule',2,'salle_exterieur','2026-12-26 07:05:23','2026-12-26 07:05:23'),(7,4,'photos/salle-04-pavillon-corniche-principale.jpg','Espace de réception moderne vue mer',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(8,4,'photos/salle-04-pavillon-corniche-exterieur.jpg','Terrasse extérieure pour accueil et jus frais',2,'salle_exterieur','2026-12-26 07:05:23','2026-12-26 07:05:23'),(9,5,'photos/salle-05-riad-ambassadeurs-principale.jpg','Salle de réception avec lustres et plâtre ciselé',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(10,5,'photos/salle-05-riad-ambassadeurs-exterieur.jpg','Pelouse privée illuminée pour événement',2,'salle_exterieur','2026-12-26 07:05:23','2026-12-26 07:05:23'),(11,6,'photos/salle-06-kasbah-souss-principale.jpg','Salle inspirée des kasbahs du Sud',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(12,6,'photos/salle-06-kasbah-souss-exterieur.jpg','Esplanade extérieure au crépuscule',2,'salle_exterieur','2026-12-26 07:05:23','2026-12-26 07:05:23'),(13,7,'photos/salle-07-palais-detroit-principale.jpg','Salle élégante avec plafonds sculptés en cèdre',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(14,7,'photos/salle-07-palais-detroit-exterieur.jpg','Terrasse panoramique aménagée à Tanger',2,'salle_exterieur','2026-12-26 07:05:23','2026-12-26 07:05:23'),(15,8,'photos/salle-08-dar-batha-principale.jpg','Patio traditionnel fassi en cèdre et zellige',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(16,8,'photos/salle-08-dar-batha-interieur.jpg','Salon de réception traditionnel vide',2,'salle_interieur','2026-12-26 07:05:23','2026-12-26 07:05:23'),(17,9,'photos/traiteur-09-dar-ziyafa-principale.jpg','Table de banquet marocain dressée avec orfèvrerie',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(18,9,'photos/traiteur-09-dar-ziyafa-plat.jpg','Pastilla royale dorée aux amandes et cannelle',2,'plat','2026-12-26 07:05:23','2026-12-26 07:05:23'),(19,10,'photos/traiteur-10-art-fassi-principale.jpg','Tajine marocain d\'agneau aux pruneaux et amandes',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(20,10,'photos/traiteur-10-art-fassi-plat.jpg','Plateau de pâtisseries fines et thé à la menthe',2,'plat','2026-12-26 07:05:23','2026-12-26 07:05:23'),(21,11,'photos/traiteur-11-saveurs-anfa-principale.jpg','Dressage gastronomique moderne sur table dressée',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(22,11,'photos/traiteur-11-saveurs-anfa-plat.jpg','Assortiment de verrines et bouchées salées halal',2,'plat','2026-12-26 07:05:23','2026-12-26 07:05:23'),(23,12,'photos/traiteur-12-table-royale-principale.jpg','Salle de banquet et arts de la table de prestige',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(24,12,'photos/traiteur-12-table-royale-plat.jpg','Pièce montée artisanale et fruits frais',2,'plat','2026-12-26 07:05:23','2026-12-26 07:05:23'),(25,13,'photos/traiteur-13-delices-souss-principale.jpg','Méchoui d\'agneau traditionnel du Souss',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(26,13,'photos/traiteur-13-delices-souss-plat.jpg','Service à thé cérémonial à la menthe',2,'plat','2026-12-26 07:05:23','2026-12-26 07:05:23'),(27,14,'photos/traiteur-14-signature-detroit-principale.jpg','Buffet sucré-salé et fontaines de jus frais',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(28,14,'photos/traiteur-14-signature-detroit-plat.jpg','Plateau de gâteaux marocains aux amandes',2,'plat','2026-12-26 07:05:23','2026-12-26 07:05:23'),(29,15,'photos/presta-15-atlas-image-principale.jpg','Matériel photo et album posés sur bureau',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(30,16,'photos/presta-16-ziana-fes-principale.jpg','Broderies dorées traditionnelles et bijoux posés',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(31,17,'photos/presta-17-fleurs-zellige-principale.jpg','Arche florale et centre de table vide',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(32,18,'photos/presta-18-dj-tarik-principale.jpg','Console audio et éclairage de scène sans public',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23'),(33,19,'photos/presta-19-prestige-auto-principale.jpg','Berline de prestige décorée sans conducteur',1,'principale','2026-12-26 07:05:23','2026-12-26 07:05:23');
/*!40000 ALTER TABLE `photos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `prestataires`
--

LOCK TABLES `prestataires` WRITE;
/*!40000 ALTER TABLE `prestataires` DISABLE KEYS */;
INSERT INTO `prestataires` VALUES (1,6,'salle','Palais des Oliviers','Domaine d\'exception au cœur de la Palmeraie avec grande salle climatisée ornée de zellige artisanal, patio à fontaine centrale et jardins arborés d\'oliviers centenaires.','Marrakech','Circuit de la Palmeraie, Km 6',2012,1,NULL,4.67,1484,'2026-12-01 11:00:00','2026-12-26 07:15:50'),(2,7,'salle','Domaine Al Menara','Architecture contemporaine et terrasses ouvrant sur un grand bassin miroir, idéal pour des réceptions élégantes en plein air ou en salle vitrée.','Marrakech','Boulevard Mohamed VI, Zone Agdal',2016,1,NULL,4.50,960,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(3,8,'salle','Villa Dar Anfa','Somptueuse villa de réception au calme de Californie combinant salons marocains raffinés, grande salle de bal lumineuse et jardin paysager.','Casablanca','Boulevard de Californie, N°48',2014,1,NULL,5.00,1740,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(4,9,'salle','Pavillon Corniche','Espace lumineux et modulable à deux pas de l\'océan, pensé pour les mariages modernes et cocktails de taille moyenne.','Casablanca','Boulevard de la Corniche, Ain Diab',2019,1,NULL,4.00,620,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(5,10,'salle','Riad des Ambassadeurs','Majestueux espace de réception à Souissi mêlant plâtre ciselé, lustres en cristal et grande pelouse privée pour les cérémonies en soirée.','Rabat','Avenue Mohammed VI, Quartier Souissi',2011,1,NULL,4.50,1210,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(6,11,'salle','Kasbah Souss Prestige','Salle inspirée des kasbahs du Sud avec esplanade fleurie, éclairage architectural chaleureux et grand parking sécurisé.','Agadir','Quartier Founty, Avenue des Palmiers',2017,1,NULL,4.50,890,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(7,12,'salle','Palais Détroit & Jardins','Lieu emblématique des hauteurs de Tanger offrant des plafonds sculptés, des salons séparés et une terrasse panoramique aménagée.','Tanger','Route de Malabata, Secteur Résidentiel',2015,1,NULL,5.00,1130,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(8,13,'salle','Dar Batha Réceptions','Cadre intime et authentique rendant hommage à l\'artisanat fassi, bois de cèdre sculpté et patio reposant.','Fès','Route d\'Imouzzer, Km 4',2018,0,NULL,4.00,540,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(9,14,'traiteur','Maison Dar Ziyafa','Maison de haute gastronomie événementielle spécialisée dans les grands banquets marocains royaux, la présentation d\'orfèvrerie et les pâtisseries fines.','Marrakech','Zone Industrielle Sidi Ghanem, Lot 112',2009,1,NULL,5.00,1654,'2026-12-01 12:00:00','2026-12-26 07:08:37'),(10,15,'traiteur','Traiteur L\'Art Fassi','Cuisine traditionnelle de Fès transmise de génération en génération : pastillas feuilletées, tajines caramélisés et méchouis fondant au four à bois.','Fès','Avenue des FAR, Ville Nouvelle',2010,1,NULL,4.50,1080,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(11,16,'traiteur','Saveurs d\'Anfa','Traiteur contemporain mariant cuisine marocaine revisitée et dressages méditerranéens raffinés avec arts de la table sur mesure.','Casablanca','Quartier Maarif, Rue Jean Jaurès',2015,1,NULL,4.50,1320,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(12,17,'traiteur','Table Royale Rabat','Prestations gastronomiques de prestige pour réceptions diplomatiques et grands mariages avec brigade dédiée et menus dégustation.','Rabat','Quartier Agdal, Rue Oued Ziz',2013,1,NULL,5.00,990,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(13,18,'traiteur','Délices du Souss','Cuisine généreuse mettant à l\'honneur le terroir du Souss, l\'huile d\'argan gastronomique, les fruits de mer et le méchoui traditionnel.','Agadir','Quartier Talborjt, Avenue du Prince Moulay Abdellah',2017,1,NULL,4.50,770,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(14,19,'traiteur','La Signature du Détroit','Rencontre culinaire entre traditions du Nord marocain et touches andalouses, buffets floraux et bar à thé cérémonial.','Tanger','Boulevard Pasteur, Centre-ville',2019,1,NULL,4.00,680,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(15,20,'photographe','Studio Atlas Image','Reportage photographique et cinématographique de mariage avec albums artisanaux reliés cuir et prise de vue aérienne.','Marrakech','Guéliz, Avenue Mohammed V',2016,1,NULL,5.00,810,'2026-12-01 12:30:00','2026-12-20 15:00:00'),(16,21,'negafa','Maison Ziana Fès','Accompagnement complet traditionnel avec caftans de haute couture brodés au fil d\'or, amariya ciselée et parures royales.','Fès','Boulevard Allal Ben Abdellah',2011,1,NULL,5.00,940,'2026-12-01 12:30:00','2026-12-20 15:00:00'),(17,22,'decorateur','Atelier Fleurs & Zellige','Scénographie florale haut de gamme, arches monumentales, éclairage architectural et nappages en lin brodé.','Casablanca','Quartier Racine, Rue d\'Alger',2018,1,NULL,4.00,720,'2026-12-01 12:30:00','2026-12-20 15:00:00'),(18,23,'dj','DJ Tarik Events','Sonorisation concert, mise en lumière dynamique et programmation musicale chaâbi, andalous, oriental et international.','Rabat','Quartier Hassan, Avenue Hassan II',2015,1,NULL,5.00,650,'2026-12-01 12:30:00','2026-12-20 15:00:00'),(19,24,'voiture','Prestige Auto Mariage','Location de berlines de luxe et véhicules anciens avec chauffeur en tenue formelle et décoration florale assortie.','Casablanca','Boulevard d\'Anfa',2020,1,NULL,4.00,490,'2026-12-01 12:30:00','2026-12-20 15:00:00');
/*!40000 ALTER TABLE `prestataires` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `salles`
--

LOCK TABLES `salles` WRITE;
/*!40000 ALTER TABLE `salles` DISABLE KEYS */;
INSERT INTO `salles` VALUES (1,1,'Palmeraie',31.6695000,-7.9628000,150,600,38000.00,52000.00,78000.00,180,'[\"Climatisation centrale\", \"Patio et jardins illuminés\", \"Loge privée\", \"Groupe électrogène\", \"Service sécurité\", \"Parking gardé\"]',1,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(2,2,'Agdal',31.5920000,-7.9775000,80,350,26000.00,35000.00,54000.00,110,'[\"Terrasse panoramique\", \"Bassin miroir\", \"Sono et éclairage de base\", \"Climatisation\", \"Loge privée\"]',1,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(3,3,'Californie',33.5435000,-7.6380000,100,450,42000.00,58000.00,88000.00,140,'[\"Jardin paysager\", \"Salons VIP\", \"Climatisation réversible\", \"Voiturier\", \"Groupe électrogène\", \"Loge mariée\"]',0,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(4,4,'Ain Diab',33.5880000,-7.6640000,60,280,24000.00,34000.00,49000.00,80,'[\"Salle modulable\", \"Terrasse cocktail\", \"Éclairage scénique\", \"Climatisation\", \"Wi-Fi\"]',1,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(5,5,'Souissi',33.9725000,-6.8365000,120,500,36000.00,48000.00,72000.00,160,'[\"Pelouse événementielle\", \"Cuisine professionnelle équipée\", \"Salons de réception\", \"Service sécurité\", \"Parking fermé\"]',1,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(6,6,'Founty',30.4030000,-9.5890000,100,420,22000.00,31000.00,46000.00,120,'[\"Esplanade extérieure\", \"Climatisation\", \"Sono intégrée\", \"Éclairage architectural\", \"Loge privée\"]',1,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(7,7,'Malabata',35.7685000,-5.7920000,120,480,29000.00,40000.00,62000.00,130,'[\"Terrasse aménagée\", \"Salons séparés\", \"Climatisation\", \"Groupe électrogène\", \"Parking sécurisé\"]',0,'2026-12-01 11:00:00','2026-12-20 15:00:00'),(8,8,'Route d\'Imouzzer',34.0315000,-5.0020000,80,320,19000.00,27000.00,42000.00,90,'[\"Patio traditionnel\", \"Décoration bois et zellige\", \"Climatisation\", \"Cuisine équipée\", \"Loge privée\"]',1,'2026-12-01 11:00:00','2026-12-20 15:00:00');
/*!40000 ALTER TABLE `salles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `traiteurs`
--

LOCK TABLES `traiteurs` WRITE;
/*!40000 ALTER TABLE `traiteurs` DISABLE KEYS */;
INSERT INTO `traiteurs` VALUES (1,9,'Gastronomie marocaine royale',100,'1/10','[\"Marrakech\", \"Casablanca\", \"Agadir\", \"Ouarzazate\"]','[\"100% Halal\", \"Menu végétarien\", \"Sans gluten\", \"Arts de la table orfèvrerie\"]',45,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(2,10,'Traditionnelle fassie',80,'1/8','[\"Fès\", \"Meknès\", \"Rabat\", \"Tanger\"]','[\"100% Halal\", \"Four à bois traditionnel\", \"Pâtisserie fine faite main\"]',30,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(3,11,'Fusion marocaine & méditerranéenne',120,'1/10','[\"Casablanca\", \"Rabat\", \"El Jadida\", \"Marrakech\"]','[\"100% Halal\", \"Options végétariennes\", \"Service à l\'assiette\", \"Dégustation préalable\"]',30,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(4,12,'Haute cuisine marocaine & internationale',100,'1/10','[\"Rabat\", \"Salé\", \"Kénitra\", \"Casablanca\"]','[\"100% Halal\", \"Menu enfant\", \"Sans allergènes\", \"Maître d\'hôtel dédié\"]',45,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(5,13,'Marocaine & produits de la mer',60,'1/12','[\"Agadir\", \"Taghazout\", \"Essaouira\", \"Taroudant\"]','[\"100% Halal\", \"Produits locaux du Souss\", \"Bar à thé cérémonial\", \"Méchoui sur place\"]',21,'2026-12-01 12:00:00','2026-12-20 15:00:00'),(6,14,'Nord-marocaine & andalouse',80,'1/10','[\"Tanger\", \"Tétouan\", \"Chefchaouen\", \"Asilah\"]','[\"100% Halal\", \"Buffet sucré-salé\", \"Pâtisseries du Nord\", \"Service floral de table\"]',30,'2026-12-01 12:00:00','2026-12-20 15:00:00');
/*!40000 ALTER TABLE `traiteurs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Benali','Karim','karim.admin@marocwedding.ma','admin','+212661000001','Marrakech',NULL,NULL,'2026-12-01 10:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 10:00:00','2026-12-01 10:00:00'),(2,'El Idrissi','Salma','salma.youssef@example.ma','couple','+212661110002','Casablanca','2027-07-17','Youssef','2026-12-02 10:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-02 10:00:00','2026-12-02 10:00:00'),(3,'Berrada','Amine','amine.kenza@example.ma','couple','+212661110003','Marrakech','2027-06-12','Kenza','2026-12-03 10:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-03 10:00:00','2026-12-03 10:00:00'),(4,'Tazi','Meriem','meriem.mehdi@example.ma','couple','+212661110004','Rabat','2027-09-25','Mehdi','2026-12-04 10:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-04 10:00:00','2026-12-04 10:00:00'),(5,'Amrani','Hamza','hamza.ghita@example.ma','couple','+212661110005','Agadir','2027-05-08','Ghita','2026-12-05 10:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-05 10:00:00','2026-12-05 10:00:00'),(6,'Palais Oliviers','Direction','contact@palais-oliviers.ma','prestataire','+212524301001','Marrakech',NULL,NULL,'2026-12-01 11:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 11:00:00','2026-12-01 11:00:00'),(7,'Domaine Menara','Direction','contact@domaine-menara.ma','prestataire','+212524301002','Marrakech',NULL,NULL,'2026-12-01 11:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 11:00:00','2026-12-01 11:00:00'),(8,'Villa Dar Anfa','Direction','contact@dar-anfa.ma','prestataire','+212522361003','Casablanca',NULL,NULL,'2026-12-01 11:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 11:00:00','2026-12-01 11:00:00'),(9,'Pavillon Corniche','Direction','contact@pavillon-corniche.ma','prestataire','+212522791004','Casablanca',NULL,NULL,'2026-12-01 11:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 11:00:00','2026-12-01 11:00:00'),(10,'Riad Ambassadeurs','Direction','contact@riad-ambassadeurs.ma','prestataire','+212537651005','Rabat',NULL,NULL,'2026-12-01 11:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 11:00:00','2026-12-01 11:00:00'),(11,'Kasbah Souss','Direction','contact@kasbah-souss.ma','prestataire','+212528841006','Agadir',NULL,NULL,'2026-12-01 11:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 11:00:00','2026-12-01 11:00:00'),(12,'Palais Detroit','Direction','contact@palais-detroit.ma','prestataire','+212539941007','Tanger',NULL,NULL,'2026-12-01 11:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 11:00:00','2026-12-01 11:00:00'),(13,'Dar Batha','Direction','contact@dar-batha-receptions.ma','prestataire','+212535631008','Fès',NULL,NULL,'2026-12-01 11:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 11:00:00','2026-12-01 11:00:00'),(14,'Dar Ziyafa','Chef Nabil','contact@dar-ziyafa.ma','prestataire','+212661201009','Marrakech',NULL,NULL,'2026-12-01 12:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:00:00','2026-12-01 12:00:00'),(15,'L\'Art Fassi','Chef Rachid','contact@art-fassi.ma','prestataire','+212661201010','Fès',NULL,NULL,'2026-12-01 12:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:00:00','2026-12-01 12:00:00'),(16,'Saveurs d\'Anfa','Chef Nadia','contact@saveurs-anfa.ma','prestataire','+212661201011','Casablanca',NULL,NULL,'2026-12-01 12:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:00:00','2026-12-01 12:00:00'),(17,'Table Royale','Chef Hicham','contact@table-royale-rabat.ma','prestataire','+212661201012','Rabat',NULL,NULL,'2026-12-01 12:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:00:00','2026-12-01 12:00:00'),(18,'Delices du Souss','Chef Brahim','contact@delices-souss.ma','prestataire','+212661201013','Agadir',NULL,NULL,'2026-12-01 12:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:00:00','2026-12-01 12:00:00'),(19,'Signature Detroit','Chef Soukaina','contact@signature-detroit.ma','prestataire','+212661201014','Tanger',NULL,NULL,'2026-12-01 12:00:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:00:00','2026-12-01 12:00:00'),(20,'Atlas Image','Omar','contact@studio-atlas-image.ma','prestataire','+212661301015','Marrakech',NULL,NULL,'2026-12-01 12:30:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:30:00','2026-12-01 12:30:00'),(21,'Ziana Fes','Laila','contact@ziana-fes.ma','prestataire','+212661301016','Fès',NULL,NULL,'2026-12-01 12:30:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:30:00','2026-12-01 12:30:00'),(22,'Fleurs Zellige','Ibtissam','contact@fleurs-zellige.ma','prestataire','+212661301017','Casablanca',NULL,NULL,'2026-12-01 12:30:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:30:00','2026-12-01 12:30:00'),(23,'Tarik Events','Tarik','contact@dj-tarik-events.ma','prestataire','+212661301018','Rabat',NULL,NULL,'2026-12-01 12:30:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:30:00','2026-12-01 12:30:00'),(24,'Prestige Auto','Yassine','contact@prestige-auto-mariage.ma','prestataire','+212661301019','Casablanca',NULL,NULL,'2026-12-01 12:30:00','$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-12-01 12:30:00','2026-12-01 12:30:00');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-26  7:21:11
