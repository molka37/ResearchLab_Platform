# ResearchLab Platform

**Plateforme de gestion des laboratoires de recherche**

ResearchLab Platform est une application web dédiée à la gestion et à l'organisation des activités d'un laboratoire de recherche : ses **membres** (étudiants et enseignants), leurs **publications**, leurs **outils** et les **événements** scientifiques.

Le backend suit une **architecture microservices** (Spring Boot / Spring Cloud) et le frontend est une application **Angular**.

> Projet réalisé dans le cadre du cours *Développement des applications Web basées sur les microservices* — ENIS.

---

## Fonctionnalités

- **Membres** : ajout, modification, suppression d'étudiants et d'enseignants ; affectation d'un encadrant à un étudiant.
- **Fiche membre complète** : un membre avec toutes ses publications, ses outils et ses événements, récupérés depuis les autres microservices.
- **Publications** : gestion des articles, conférences, thèses… et affectation des auteurs.
- **Outils** : gestion des outils développés (dépôts, logiciels) et affectation à un membre.
- **Événements** : gestion des événements et inscription des membres.
- **Tableau de bord** : statistiques et graphiques (membres par type, événements par lieu).
- **Authentification** : connexion via Firebase, pages protégées.

---

## Architecture

```mermaid
flowchart TB
    FRONT["Frontend Angular<br/>:4200"] -->|HTTP REST| GW["API Gateway<br/>:9000"]

    GW --> MS["membre-service<br/>:8081"]
    GW --> PS["publication-service<br/>:8082"]
    GW --> OS["outil-service<br/>:8083"]
    GW --> ES["evenement-service<br/>:8084"]

    MS -. OpenFeign .-> PS
    MS -. OpenFeign .-> OS
    MS -. OpenFeign .-> ES

    MS --- DB1[("membredb")]
    PS --- DB2[("publication_db")]
    OS --- DB3[("outil_db")]
    ES --- DB4[("evenement_db")]

    CFG["Config Server<br/>:8888"] -. configuration .-> GW & MS & PS & OS & ES
    EUR["Eureka Registry<br/>:8761"] -. découverte .-> GW & MS & PS & OS & ES
```

### Services

| Service | Port | Rôle | Base de données |
|---|---|---|---|
| `ConfigServer` | 8888 | Configuration centralisée (dossier `myconfig`, dépôt git) | — |
| `registry-service` | 8761 | Annuaire Eureka : chaque service s'y enregistre | — |
| `gateway-service` | 9000 | Point d'entrée unique, routage `lb://` et gestion du CORS | — |
| `demo` (membre-service) | 8081 | Membres, étudiants, enseignants + liaisons | `membredb` |
| `publication-service` | 8082 | Publications | `publication_db` |
| `outil-service` | 8083 | Outils | `outil_db` |
| `evenement-service` | 8084 | Événements | `evenement_db` |

### Communication entre microservices

Chaque microservice possède **sa propre base de données**. Les liens entre un membre et ses publications, outils ou événements sont stockés **dans le service membre**, sous forme d'identifiants, dans trois tables d'association :

| Table | Clé composite |
|---|---|
| `membre_publication` | (`publication_id`, `auteur_id`) |
| `membre_outil` | (`outil_id`, `membre_id`) |
| `membre_evenement` | (`evenement_id`, `membre_id`) |

Pour afficher les détails, le service membre appelle les autres services avec **OpenFeign** (`@FeignClient`). Les noms des services sont résolus par **Eureka**. Chaque proxy Feign possède un **fallback** (Resilience4j) : si un service est indisponible, les autres continuent de répondre.

Exemple : `GET /membres/fullmember/2`

1. Le service membre lit le membre 2 dans `membredb`.
2. Il lit ses liens dans les tables d'association.
3. Il appelle `GET /publications/{id}`, `GET /outils/{id}` et `GET /evenements/{id}` via Feign.
4. Il renvoie le membre avec ses listes `pubs`, `outils` et `evenements`.

---

## Technologies

**Backend**
- Java 21 (17 pour les services d'infrastructure)
- Spring Boot 4.1, Spring Cloud 2025.1
- Spring Cloud Config, Netflix Eureka, Spring Cloud Gateway
- OpenFeign, Resilience4j (circuit breaker)
- Spring Data JPA / Hibernate, MySQL (MariaDB via XAMPP)
- Lombok

**Frontend**
- Angular 22 (composants standalone)
- Angular Material
- Chart.js / ng2-charts
- Firebase Authentication

**Monitoring**
- Spring Boot Actuator, Micrometer, Prometheus

---

## Structure du dépôt

```
ResearchLab_Platform/
├── backend/
│   ├── ConfigServer/            # Config Server + dossier myconfig (configuration des services)
│   ├── registry-service/        # Eureka
│   ├── gateway-service/         # API Gateway
│   ├── demo/                    # membre-service
│   ├── publication-service/
│   ├── outil-service/
│   └── evenement-service/
├── Lab/                         # Frontend Angular
├── monitoring/                  # Prometheus (docker-compose)
└── README.md
```

---

## Lancement

### Prérequis
- JDK 21
- Maven (ou le wrapper `mvnw` fourni)
- MySQL sur le port 3306 (par exemple via XAMPP), utilisateur `root` sans mot de passe
- Node.js et npm

Les bases de données sont créées automatiquement au démarrage (`createDatabaseIfNotExist=true`).

### 1. Backend — démarrer dans cet ordre

1. **MySQL**
2. **ConfigServer** (8888)
3. **registry-service** — Eureka (8761)
4. **publication-service**, **outil-service**, **evenement-service**
5. **demo** — membre-service (8081)
6. **gateway-service** (9000)

Vérifier dans Eureka (http://localhost:8761) que tous les services sont `UP`.

> La configuration est lue depuis le dépôt git `ConfigServer/src/main/resources/myconfig`.
> Après toute modification d'un fichier de ce dossier : `git add . && git commit`, puis redémarrer le service concerné.

### 2. Frontend

```bash
cd Lab
npm install --legacy-peer-deps
ng serve
```

Ouvrir http://localhost:4200.

---

## Principaux endpoints (via le gateway, port 9000)

### Membres
| Méthode | URL | Description |
|---|---|---|
| GET | `/membres` | Liste des membres |
| GET | `/membres/{id}` | Un membre |
| GET | `/membres/fullmember/{id}` | Membre + publications, outils, événements |
| POST | `/membres/etudiant` | Créer un étudiant |
| POST | `/membres/enseignant` | Créer un enseignant |
| PUT | `/membres/etudiant/{id}` · `/membres/enseignant/{id}` | Modifier |
| DELETE | `/membres/{id}` | Supprimer |
| PUT | `/membres/etudiant/{id}/encadrant/{idEns}` | Affecter un encadrant |
| GET | `/membres/enseignant/{id}/etudiants` | Étudiants encadrés |

### Liaisons
| Méthode | URL | Description |
|---|---|---|
| PUT | `/membres/{idMembre}/publications/{idPub}` | Ajouter un auteur à une publication |
| PUT | `/membres/{idMembre}/outils/{idOutil}` | Affecter un outil à un membre |
| PUT | `/membres/{idMembre}/evenements/{idEvt}` | Inscrire un membre à un événement |

### Publications, outils, événements
| Méthode | URL | Description |
|---|---|---|
| GET · POST | `/publications` | Lister · créer |
| GET · PUT · DELETE | `/publications/{id}` | Lire · modifier · supprimer |
| GET | `/publications/search/type?type=…` · `/publications/search/annee?annee=…` | Recherches |
| GET · POST | `/outils` | Lister · créer |
| GET · PUT · DELETE | `/outils/{id}` | Lire · modifier · supprimer |
| GET · POST | `/evenements` | Lister · créer |
| GET · PUT · DELETE | `/evenements/{id}` | Lire · modifier · supprimer |
| GET | `/evenements/avenir` | Événements à venir |

---

## Auteur

**Molka Dammak** — ENIS