-- phpMyAdmin SQL Dump
-- version 4.7.1
-- https://www.phpmyadmin.net/
--
-- Hôte : sql7.freesqldatabase.com
-- Généré le :  mar. 27 mai 2025 à 19:02
-- Version du serveur :  5.5.62-0ubuntu0.14.04.1
-- Version de PHP :  7.0.33-0ubuntu0.16.04.16

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données :  `sql7780941`
--

-- --------------------------------------------------------

--
-- Structure de la table `annonce`
--

CREATE TABLE `annonce` (
  `ID_annonce` int(11) NOT NULL,
  `Type_an` varchar(255) DEFAULT NULL,
  `date_pub` date DEFAULT NULL,
  `titre` varchar(255) DEFAULT NULL,
  `description` text,
  `ID_utilisateur` int(11) DEFAULT NULL,
  `VENDU` tinyint(1) DEFAULT '0',
  `ALOUEE` tinyint(1) DEFAULT '0',
  `ID_prop` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `annonce`
--

INSERT INTO `annonce` (`ID_annonce`, `Type_an`, `date_pub`, `titre`, `description`, `ID_utilisateur`, `VENDU`, `ALOUEE`, `ID_prop`) VALUES
(1, 'vente', '2025-05-24', 'jsp hhh', 'agh na renek', 15, 0, 0, 0),
(2, 'vente', '2025-05-23', 'azul', 'jsp hhh', 15, 0, 0, 2),
(4, 'vente', '2025-05-26', 'hjsp', '2323', 15, 0, 0, 3),
(5, 'vente', '2025-05-27', 'villa zefoune', 'bonjour , je met en vente une villa a azefoune avec un prix raisonnable ', 15, 0, 0, 4),
(6, 'vente', '2025-05-27', 'bonjour', 'BINHJHDFODF DFJDFNJDFJ', 15, 0, 0, 5),
(7, 'vente', '2025-05-27', 'belle maison', 'Située dans un quartier calme et recherché, cette magnifique villa de 220 m² allie confort, luminosité et modernité. Elle se compose de 5 pièces spacieuses, d’un grand salon avec baies vitrées donnant sur un jardin arboré, d’une cuisine équipée, ainsi que de 3 chambres dont une suite parentale.\r\n\r\nLa propriété dispose également d’un garage privé, d’une terrasse avec vue imprenable sur les montagnes, et d’un accès rapide au centre-ville.', 15, 0, 0, 6),
(8, 'vente', '2025-05-27', 'garage', 'binjour', 15, 0, 0, 7),
(9, 'vente', '2025-05-27', 'azaz', 'SDSD SDj zhb zj bzknd jzdhv zh bezilhe zkue gzlio jz', 15, 0, 0, 8),
(10, 'vente', '2025-05-27', 'appartement f4', 'Aucune description', 31, 0, 0, 9),
(11, 'vente', '2025-05-27', 'appartement f4', 'Aucune description', 31, 0, 0, 10);

-- --------------------------------------------------------

--
-- Structure de la table `location`
--

CREATE TABLE `location` (
  `ID_location` int(11) NOT NULL,
  `ID_annonce` int(11) NOT NULL,
  `ID_utilisateur` int(11) NOT NULL,
  `date_debut` date NOT NULL,
  `date_fin` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Structure de la table `offre`
--

CREATE TABLE `offre` (
  `ID_offre` int(11) NOT NULL,
  `ID_utilisateur` int(11) NOT NULL,
  `ID_annonce` int(11) NOT NULL,
  `message` text,
  `statut` enum('pending','accepted','rejected') DEFAULT 'pending',
  `date_offre` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Structure de la table `propiete`
--

CREATE TABLE `propiete` (
  `ID_prop` int(11) NOT NULL,
  `type` varchar(255) DEFAULT NULL,
  `superficie` varchar(10) DEFAULT NULL,
  `rue` varchar(255) DEFAULT NULL,
  `ville` varchar(255) DEFAULT NULL,
  `code_postal` varchar(10) DEFAULT NULL,
  `Wilaya` varchar(20) DEFAULT NULL,
  `prix` varchar(20) DEFAULT NULL,
  `description` text,
  `lien_image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `propiete`
--

INSERT INTO `propiete` (`ID_prop`, `type`, `superficie`, `rue`, `ville`, `code_postal`, `Wilaya`, `prix`, `description`, `lien_image`) VALUES
(1, 'villa', '1212', 'eyeryeyr', 'tizi', '19000', 'TIZI GIZAN', '139482', 'agh na renek', NULL),
(2, 'villa', '123', 'rue des freres', 'tizi', '14999', 'adrar', '199922', 'jsp hhh', NULL),
(3, 'villa', '1212', '2323', '2323', '2323', '2323', '200000', '2323', NULL),
(4, 'villa', '400', 'rue des freres ouchene', '16000', '12212', 'Tizi ouzou', '1229998', 'bonjour , je met en vente une villa a azefoune avec un prix raisonnable ', '/uploads/1748342665146-203692291-Capture d\'Ã©cran 2025-03-22 192635.png'),
(5, 'appartement', '1212', 'eyeryeyr', 'tizi', '19000', 'tizi ouzou', '12121220', 'BINHJHDFODF DFJDFNJDFJ', '/uploads/1748343023212-396183379-construction-maison-Bossard-1200x844.jpg'),
(6, 'maison', '90', 'rue des freres ouchene', 'bab el oued', '160001', 'Alger', '3999999', 'Située dans un quartier calme et recherché, cette magnifique villa de 220 m² allie confort, luminosité et modernité. Elle se compose de 5 pièces spacieuses, d’un grand salon avec baies vitrées donnant sur un jardin arboré, d’une cuisine équipée, ainsi que de 3 chambres dont une suite parentale.\r\n\r\nLa propriété dispose également d’un garage privé, d’une terrasse avec vue imprenable sur les montagnes, et d’un accès rapide au centre-ville.', '/uploads/1748343173864-874278016-20210304-maisons-france-confort-realisation-maison-contemporaine4.jpg'),
(7, 'garage', '50', 'huessien day 17263', 'pool', '12000', 'tipaza', '1383832', 'binjour', '/uploads/1748343665665-384834898-construction-maison-Bossard-1200x844.jpg'),
(8, 'villa', '1212', 'huessien day 17263', 'vile', '121212', 'Tizi ouzou', '12124', 'SDSD SDj zhb zj bzknd jzdhv zh bezilhe zkue gzlio jz', '/uploads/1748344557162-745491499-relook-studio-appartement-paris.jpg'),
(9, 'appartement', '100', 'tizi-ouzou', 'tizi-ouzou', '15000', 'Tizi-Ouzou', '99999', 'Aucune description', '/uploads/1748351164218-954417139-pexels-pixabay-259588.jpg'),
(10, 'appartement', '99', 'tizi-ouzou', 'tizi ouzou', '15000', 'Tizi-Ouzou', '100000', 'Aucune description', '/uploads/1748352293908-276486798-pexels-pixabay-259588.jpg');

-- --------------------------------------------------------

--
-- Structure de la table `utilisateur`
--

CREATE TABLE `utilisateur` (
  `ID_utilisateur` int(11) NOT NULL,
  `nom` varchar(255) DEFAULT NULL,
  `prenom` varchar(255) DEFAULT NULL,
  `num_tel` varchar(10) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `password` text
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `utilisateur`
--

INSERT INTO `utilisateur` (`ID_utilisateur`, `nom`, `prenom`, `num_tel`, `email`, `password`) VALUES
(1, 'AAA', 'AAA', '1111111111', 'laminezair69@gmail.com', '12345678'),
(2, 'elon', 'musk', '0718212315', 'lamine@gmail.com', '123445678'),
(10, 'azz', 'azaz', '121212212', 'lamine12@gmail.com', '1234'),
(12, 'hello', 'world', '0827376271', 'lamisssne@gmail.com', '12345678'),
(13, 'rabah', 'berre', '078488458', 'rabah@outlook.com', '1234'),
(15, 'younes', 'gharbi', '0982736171', 'youneslhadj@gmail.com', '1234'),
(17, 'aa', 'aa', '122', 'laminezair@gmail.com', '1234'),
(20, 'aa', 'aa', '122', 'laminezair2@gmail.com', '1234'),
(21, 'ahmed', 'ahmed', '2937372', 'Ahmedbelaiboud21@gmail.com', '1234'),
(22, 'AAA', 'AAA', '1111111121', 'laminezair69112@gmail.com', '12345678'),
(23, 'AAA', 'AAA', '1111111121', 'laminezair9112@gmail.com', '12345678'),
(24, 'AAA', 'AAA', '1111111121', 'laminezair121222@gmail.com', '12345678'),
(25, 'AAA', 'AAA', '1111111121', 'laminezair12122@gmail.com', '12345678'),
(28, 'zebi', 'nemi', '1111111111', 'aminozairdz@gmail.com', '11111111'),
(31, 'Belaiboud', 'Ahmed', '0555555555', 'abelaiboud6@gmail.com', '12345678');

-- --------------------------------------------------------

--
-- Structure de la table `vente`
--

CREATE TABLE `vente` (
  `ID_vente` int(11) NOT NULL,
  `ID_annonce` int(11) NOT NULL,
  `ID_utilisateur` int(11) NOT NULL,
  `prix` decimal(10,2) NOT NULL,
  `date_vente` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `annonce`
--
ALTER TABLE `annonce`
  ADD PRIMARY KEY (`ID_annonce`),
  ADD KEY `ID_utilisateur` (`ID_utilisateur`),
  ADD KEY `fk_ID_prop` (`ID_prop`);

--
-- Index pour la table `location`
--
ALTER TABLE `location`
  ADD PRIMARY KEY (`ID_location`),
  ADD UNIQUE KEY `ID_annonce` (`ID_annonce`),
  ADD KEY `ID_utilisateur` (`ID_utilisateur`);

--
-- Index pour la table `offre`
--
ALTER TABLE `offre`
  ADD PRIMARY KEY (`ID_offre`),
  ADD KEY `ID_utilisateur` (`ID_utilisateur`),
  ADD KEY `ID_annonce` (`ID_annonce`);

--
-- Index pour la table `propiete`
--
ALTER TABLE `propiete`
  ADD PRIMARY KEY (`ID_prop`);

--
-- Index pour la table `utilisateur`
--
ALTER TABLE `utilisateur`
  ADD PRIMARY KEY (`ID_utilisateur`),
  ADD UNIQUE KEY `email` (`email`(191));

--
-- Index pour la table `vente`
--
ALTER TABLE `vente`
  ADD PRIMARY KEY (`ID_vente`),
  ADD UNIQUE KEY `ID_annonce` (`ID_annonce`),
  ADD KEY `ID_utilisateur` (`ID_utilisateur`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `annonce`
--
ALTER TABLE `annonce`
  MODIFY `ID_annonce` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
--
-- AUTO_INCREMENT pour la table `location`
--
ALTER TABLE `location`
  MODIFY `ID_location` int(11) NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT pour la table `offre`
--
ALTER TABLE `offre`
  MODIFY `ID_offre` int(11) NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT pour la table `propiete`
--
ALTER TABLE `propiete`
  MODIFY `ID_prop` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;
--
-- AUTO_INCREMENT pour la table `utilisateur`
--
ALTER TABLE `utilisateur`
  MODIFY `ID_utilisateur` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;
--
-- AUTO_INCREMENT pour la table `vente`
--
ALTER TABLE `vente`
  MODIFY `ID_vente` int(11) NOT NULL AUTO_INCREMENT;
--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `location`
--
ALTER TABLE `location`
  ADD CONSTRAINT `location_ibfk_1` FOREIGN KEY (`ID_annonce`) REFERENCES `annonce` (`ID_annonce`),
  ADD CONSTRAINT `location_ibfk_2` FOREIGN KEY (`ID_utilisateur`) REFERENCES `utilisateur` (`ID_utilisateur`);

--
-- Contraintes pour la table `offre`
--
ALTER TABLE `offre`
  ADD CONSTRAINT `offre_ibfk_1` FOREIGN KEY (`ID_utilisateur`) REFERENCES `utilisateur` (`ID_utilisateur`),
  ADD CONSTRAINT `offre_ibfk_2` FOREIGN KEY (`ID_annonce`) REFERENCES `annonce` (`ID_annonce`);

--
-- Contraintes pour la table `vente`
--
ALTER TABLE `vente`
  ADD CONSTRAINT `vente_ibfk_1` FOREIGN KEY (`ID_annonce`) REFERENCES `annonce` (`ID_annonce`),
  ADD CONSTRAINT `vente_ibfk_2` FOREIGN KEY (`ID_utilisateur`) REFERENCES `utilisateur` (`ID_utilisateur`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
