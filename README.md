# ResearchLab Platform

**Plateforme de gestion des laboratoires de recherche**

ResearchLab Platform est une application web destinée à faciliter la gestion et l'organisation des activités des laboratoires de recherche. Elle vise à centraliser les informations relatives aux membres, aux publications scientifiques, aux événements et aux outils disponibles au sein des laboratoires.

Le projet repose sur une architecture distribuée basée sur des microservices Spring Boot, avec un frontend Angular permettant aux utilisateurs d'interagir avec les différentes fonctionnalités de la plateforme.

> **Project Status:** En cours de développement (Work in Progress).

---

## 1. Objectifs du projet

L'objectif principal est de concevoir une plateforme centralisée permettant de :

- Gérer les informations des membres des laboratoires de recherche.
- Organiser et consulter les publications scientifiques.
- Gérer les événements et les activités scientifiques.
- Répertorier les outils et les ressources des laboratoires.
- Visualiser les données à travers des tableaux de bord interactifs.
- Assurer une communication entre les différents services à travers des API REST.
- Proposer une interface utilisateur moderne, intuitive et responsive.

## 2. Architecture du projet

L'application adopte une architecture microservices afin de séparer les différentes responsabilités fonctionnelles et de faciliter la maintenance et l'évolution du système.

### Architecture globale

```text
                  ANGULAR FRONTEND
                       |
                       | HTTP / REST
                       |
                SPRING CLOUD GATEWAY
                     Port 9000
                       |
                       |
                 EUREKA SERVER
                  Port 8761
                       |
          +------------+------------+
          |            |            |
          v            v            v
     MEMBRE         PUBLICATION    EVENEMENT
     SERVICE         SERVICE       SERVICE
          |            |            |
          +------------+------------+
                       |
                       v
                  OUTIL SERVICE

          CONFIGURATION CENTRALISÉE
                       |
                 CONFIG SERVER
                   Port 8888
                       |
                  GIT LOCAL
              Configuration Repository
```

*Schéma conceptuel de l'architecture cible. Les intégrations et fonctionnalités sont progressivement mises en place.*

### Backend – Microservices Spring Boot

Le backend est organisé autour de quatre microservices fonctionnels :

| Microservice | Responsabilité |
|---|---|
| Membre Service | Gestion des membres des laboratoires |
| Publication Service | Gestion des publications scientifiques |
| Événement Service | Gestion des événements scientifiques |
| Outil Service | Gestion des outils et ressources |

### Infrastructure Spring Cloud

L'architecture utilise plusieurs composants de l'écosystème Spring Cloud :

- **Spring Cloud Gateway :** point d'entrée unique pour les requêtes HTTP provenant du frontend.
- **Netflix Eureka :** serveur de découverte et d'enregistrement des microservices.
- **Spring Cloud Config Server :** centralisation et distribution des configurations des services.
- **Git :** gestion des fichiers de configuration utilisés par Config Server.
- **OpenFeign :** communication déclarative entre les microservices à travers des appels REST.

### Communication interservices

OpenFeign est utilisé pour faciliter les échanges entre les microservices.

Par exemple, le Membre Service peut récupérer des informations provenant des autres services :

- Publications scientifiques.
- Événements.
- Outils disponibles.

Cette approche permet de limiter le couplage entre les services et de faciliter leur évolution indépendante.

## 3. Frontend – Angular

Le frontend est développé avec Angular et Angular Material.

Les principales fonctionnalités prévues et en cours de développement comprennent :

- Interfaces CRUD pour la gestion des différentes entités.
- Formulaires de création et de modification.
- Consultation et affichage des données.
- Tableaux de bord interactifs avec Chart.js.
- Navigation entre les différentes sections de la plateforme.
- Protection des routes avec Angular Route Guards.
- Organisation des interfaces en composants et services Angular.

### Technologies frontend

- Angular
- TypeScript
- Angular Material
- HTML5 / CSS3
- Chart.js
- RxJS

## 4. Technologies utilisées

| Domaine | Technologies |
|---|---|
| Frontend | Angular, TypeScript |
| UI | Angular Material |
| Visualisation | Chart.js |
| Backend | Java, Spring Boot |
| Architecture | Microservices |
| API Gateway | Spring Cloud Gateway |
| Service Discovery | Netflix Eureka |
| Configuration | Spring Cloud Config |
| Configuration Versioning | Git |
| Communication interservices | OpenFeign |
| Build Backend | Maven |
| IDE | IntelliJ IDEA, Visual Studio Code |

## 5. Structure du repository

L'organisation actuelle du repository est la suivante :

```text
ResearchLab_Platform/
│
├── Lab/                         # Angular Frontend
│   ├── src/
│   ├── public/
│   ├── angular.json
│   ├── package.json
│   └── README.md
│
├── backend/
│   │
│   ├── ConfigServer/            # Centralized Configuration
│   │   ├── src/
│   │   └── pom.xml
│   │
│   ├── registry-service/        # Eureka Server
│   │   ├── src/
│   │   └── pom.xml
│   │
│   ├── gateway-service/         # API Gateway
│   │   ├── src/
│   │   └── pom.xml
│   │
│   └── demo/                    # Functional Microservices
│
└── README.md
```

## 6. Installation et lancement

### Prérequis

Avant de démarrer le projet, installer :

- JDK 21.
- Maven.
- Node.js et npm.
- Angular CLI.
- Git.
- MySQL (si nécessaire pour les services configurés avec MySQL).
- IntelliJ IDEA ou un IDE équivalent.

### Étape 1 – Cloner le repository

```bash
git clone https://github.com/molka37/ResearchLab_Platform.git

cd ResearchLab_Platform
```

### Étape 2 – Démarrer Config Server

Lancer le projet `ConfigServer` depuis IntelliJ IDEA ou avec Maven :

```bash
cd backend/ConfigServer

./mvnw spring-boot:run
```

Sous Windows :

```powershell
.\mvnw.cmd spring-boot:run
```

Le serveur de configuration utilise le port **8888**.

### Étape 3 – Démarrer Eureka Server

```bash
cd backend/registry-service

.\mvnw.cmd spring-boot:run
```

Dashboard Eureka :

http://localhost:8761/

### Étape 4 – Démarrer les microservices

Démarrer les quatre microservices fonctionnels depuis leurs projets Spring Boot respectifs.

Chaque service doit pouvoir récupérer sa configuration depuis Config Server et s'enregistrer auprès d'Eureka selon sa configuration.

### Étape 5 – Démarrer API Gateway

```bash
cd backend/gateway-service

.\mvnw.cmd spring-boot:run
```

Gateway utilise le port **9000**.

### Étape 6 – Démarrer Angular

Ouvrir un nouveau terminal :

```bash
cd Lab

npm install

ng serve
```

Accéder à l'application :

http://localhost:4200/

## 7. Ports et services

| Composant | Port |
|---|---:|
| Angular | 4200 |
| Config Server | 8888 |
| Eureka Server | 8761 |
| API Gateway | 9000 |
| Membre Service | 8081 |

Les ports des autres microservices dépendent de leur configuration respective.

## 8. État actuel du développement

Le projet est actuellement en phase de développement et d'intégration.

### Fonctionnalités et composants en cours de réalisation

- [x] Mise en place du repository Git principal.
- [x] Organisation du frontend Angular et du backend Spring Boot.
- [x] Mise en place de Config Server avec un repository Git local.
- [x] Démarrage du serveur Eureka.
- [x] Mise en place de Spring Cloud Gateway.
- [x] Enregistrement et découverte des services dans Eureka.
- [x] Vérification de la communication entre Gateway et Eureka.
- [ ] Finalisation des quatre microservices fonctionnels.
- [ ] Finalisation des échanges interservices avec OpenFeign.
- [ ] Finalisation des opérations CRUD et de la persistance des données.
- [ ] Intégration complète du frontend Angular avec les API backend.
- [ ] Tests d'intégration et validation globale de la plateforme.

## 9. Perspectives d'évolution

Les prochaines étapes du projet portent notamment sur :

- La finalisation des fonctionnalités métier des microservices.
- L'intégration complète des appels REST entre les services.
- La sécurisation des API et la gestion des rôles utilisateurs.
- La validation des échanges entre Angular et le backend.
- L'amélioration des tableaux de bord et de la visualisation des données.
- Les tests fonctionnels et d'intégration.
- La préparation du déploiement de la plateforme.

---

## 10. Project Information

**Project Name:** ResearchLab Platform

**Domain:** Research Laboratory Management

**Architecture:** Microservices

**Backend:** Java – Spring Boot – Spring Cloud

**Frontend:** Angular – Angular Material

**Development Status:** In Progress

---

*ResearchLab Platform – A centralized platform for managing research laboratory activities.*