# ResearchLab Platform

**Plateforme de gestion des laboratoires de recherche**

ResearchLab Platform est une application web dédiée à la gestion et à l'organisation des activités des laboratoires de recherche. Elle centralise les informations relatives aux membres, aux publications scientifiques, aux événements et aux outils disponibles au sein des laboratoires.

La plateforme repose sur une architecture distribuée basée sur les microservices Spring Boot, avec une interface utilisateur développée en Angular.

## 1. Objectifs du projet

- Centraliser la gestion des informations des membres des laboratoires.
- Gérer et consulter les publications scientifiques.
- Organiser les événements et les activités scientifiques.
- Répertorier les outils et les ressources des laboratoires.
- Visualiser les données à travers des tableaux de bord interactifs.
- Faciliter les échanges entre les différents services.
- Fournir une interface web intuitive et ergonomique.

## 2. Architecture du projet

L'application adopte une architecture microservices basée sur Spring Boot et Spring Cloud.

### Architecture globale

```text
                 ANGULAR FRONTEND
                       |
                    HTTP/REST
                       |
               SPRING CLOUD GATEWAY
                    Port 9000
                       |
                 EUREKA SERVER
                    Port 8761
                       |
          +------------+------------+
          |            |            |
          v            v            v
       MEMBRE      PUBLICATION   EVENEMENT
       SERVICE      SERVICE      SERVICE
          |            |            |
          +------------+------------+
                       |
                   OUTIL SERVICE

              CONFIG SERVER
                 Port 8888
                       |
                  GIT REPOSITORY
```

### Backend – Spring Boot Microservices

L'architecture fonctionnelle repose sur quatre microservices :

| Microservice | Responsabilité |
|---|---|
| Membre Service | Gestion des membres des laboratoires |
| Publication Service | Gestion des publications scientifiques |
| Événement Service | Gestion des événements scientifiques |
| Outil Service | Gestion des outils et ressources |

### Infrastructure Spring Cloud

- **Spring Cloud Gateway :** point d'entrée unique pour les requêtes HTTP du frontend.
- **Netflix Eureka :** enregistrement et découverte des microservices.
- **Spring Cloud Config Server :** centralisation et distribution des configurations.
- **Git :** gestion des fichiers de configuration.
- **OpenFeign :** communication déclarative entre les microservices à travers des API REST.

### Communication interservices

OpenFeign facilite les interactions entre les différents microservices.

Le Membre Service peut notamment récupérer les informations relatives aux publications, aux événements et aux outils à travers des appels REST vers les services correspondants.

## 3. Frontend – Angular

Le frontend est développé avec Angular et Angular Material.

Principales fonctionnalités :

- Interfaces CRUD pour la gestion des différentes entités.
- Formulaires de création, modification et consultation.
- Tableaux de bord interactifs avec Chart.js.
- Navigation entre les différentes fonctionnalités.
- Protection des routes avec Angular Route Guards.
- Organisation du code en composants, modèles et services Angular.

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
| Configuration centralisée | Spring Cloud Config |
| Versionnement des configurations | Git |
| Communication interservices | OpenFeign |
| Build | Maven |
| IDE | IntelliJ IDEA, Visual Studio Code |

## 5. Structure du repository

```text
ResearchLab_Platform/
│
├── Lab/                         # Angular Frontend
│   ├── src/
│   ├── public/
│   ├── angular.json
│   └── package.json
│
├── backend/
│   │
│   ├── ConfigServer/            # Spring Cloud Config Server
│   │
│   ├── registry-service/        # Eureka Discovery Server
│   │
│   ├── gateway-service/         # Spring Cloud Gateway
│   │
│   └── demo/                    # Functional Microservices
│
└── README.md
```

## 6. Installation et lancement

### Prérequis

- JDK 21
- Maven
- Node.js et npm
- Angular CLI
- Git
- MySQL
- IntelliJ IDEA ou un IDE équivalent

### 1. Cloner le repository

```bash
git clone https://github.com/molka37/ResearchLab_Platform.git

cd ResearchLab_Platform
```

### 2. Démarrer Config Server

```powershell
cd backend/ConfigServer

.\mvnw.cmd spring-boot:run
```

Port : `8888`

### 3. Démarrer Eureka Server

```powershell
cd backend/registry-service

.\mvnw.cmd spring-boot:run
```

Dashboard Eureka :

http://localhost:8761/

### 4. Démarrer les microservices

Lancer les quatre microservices fonctionnels depuis leurs projets Spring Boot respectifs.

Chaque service utilise Config Server pour récupérer sa configuration et Eureka pour son enregistrement et sa découverte.

### 5. Démarrer API Gateway

```powershell
cd backend/gateway-service

.\mvnw.cmd spring-boot:run
```

Port : `9000`

### 6. Démarrer Angular

Dans un nouveau terminal :

```bash
cd Lab

npm install

ng serve
```

Accéder à l'application :

http://localhost:4200/

## 7. Ports des services

| Composant | Port |
|---|---:|
| Angular | 4200 |
| Config Server | 8888 |
| Eureka Server | 8761 |
| API Gateway | 9000 |
| Membre Service | 8081 |

Les ports des autres microservices sont définis dans leurs configurations respectives.

## 8. Project Information

| Information | Description |
|---|---|
| Project Name | ResearchLab Platform |
| Domain | Research Laboratory Management |
| Architecture | Microservices |
| Backend | Java – Spring Boot – Spring Cloud |
| Frontend | Angular – Angular Material |
| Communication | REST API – OpenFeign |
| Service Discovery | Netflix Eureka |
| API Gateway | Spring Cloud Gateway |
| Configuration | Spring Cloud Config – Git |

---

*ResearchLab Platform – Centralizing and simplifying research laboratory management.*