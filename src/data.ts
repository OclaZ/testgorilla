import { Category } from "./types";

export const CATEGORIES: Category[] = [
  {
    id: "mlops",
    name: "MLOps",
    description: "Machine Learning Operations",
    color: "#00e676",
    questions: [
      {
        id: "m1",
        text: "Que signifie l'acronyme MLOps ?",
        options: ["Machine Learning Operations", "Model Learning Optimization", "Machine Logic Operations", "Model Lifecycle Optimization"],
        correctAnswer: 0
      },
      {
        id: "m2",
        text: "Quel est l'objectif principal du MLOps ?",
        options: ["Développer uniquement des modèles de deep learning", "Automatiser et industrialiser le cycle de vie des modèles ML", "Remplacer les data scientists", "Créer des bases de données"],
        correctAnswer: 1
      },
      {
        id: "m3",
        text: "Quelle discipline est combinée avec le ML pour former le MLOps ?",
        options: ["DevOps", "Web Design", "Réseaux informatiques", "Cybersécurité"],
        correctAnswer: 0
      },
      {
        id: "m4",
        text: "Quel artefact est spécifique au MLOps par rapport au DevOps ?",
        options: ["Code uniquement", "Modèles et données", "Interfaces utilisateur", "Scripts HTML"],
        correctAnswer: 1
      },
      {
        id: "m5",
        text: "Quelle étape fait partie du cycle de vie d'un modèle ML ?",
        options: ["Monitoring", "Compilation HTML", "Conception graphique", "Gestion des utilisateurs"],
        correctAnswer: 0
      },
      {
        id: "m6",
        text: "Quel outil est principalement utilisé pour le versioning du code ?",
        options: ["Docker", "Git", "Kubernetes", "Airflow"],
        correctAnswer: 1
      },
      {
        id: "m7",
        text: "Quel outil permet de versionner les données et les modèles ?",
        options: ["DVC", "Flask", "Selenium", "OpenCV"],
        correctAnswer: 0
      },
      {
        id: "m8",
        text: "Quel outil est couramment utilisé pour le suivi des expériences ?",
        options: ["MLflow", "NumPy", "Matplotlib", "BeautifulSoup"],
        correctAnswer: 0
      },
      {
        id: "m9",
        text: "Quel est l'avantage principal du versioning des données ?",
        options: ["Réduire la taille des fichiers", "Assurer la reproductibilité des expériences", "Accélérer l'entraînement", "Améliorer la visualisation"],
        correctAnswer: 1
      },
      {
        id: "m10",
        text: "Quel composant stocke les modèles entraînés et leurs métadonnées ?",
        options: ["Data Lake", "Model Registry", "API Gateway", "Load Balancer"],
        correctAnswer: 1
      },
      {
        id: "m11",
        text: "Quel outil est couramment utilisé pour l'orchestration des pipelines ML ?",
        options: ["Apache Airflow", "Pandas", "Seaborn", "GitHub"],
        correctAnswer: 0
      },
      {
        id: "m12",
        text: "Quel est le rôle principal d'un pipeline ML ?",
        options: ["Visualiser les données", "Automatiser les étapes du cycle de vie du modèle", "Créer des interfaces graphiques", "Remplacer les bases de données"],
        correctAnswer: 1
      },
      {
        id: "m13",
        text: "Quelle est la principale différence entre ETL et pipeline ML ?",
        options: ["Les pipelines ML incluent l'entraînement et l'évaluation des modèles", "L'ETL inclut le deep learning", "Les pipelines ML ne traitent pas les données", "Il n'y a aucune différence"],
        correctAnswer: 0
      },
      {
        id: "m15",
        text: "Quel avantage offre l'orchestration des pipelines ?",
        options: ["Réduction de la sécurité", "Automatisation et planification des tâches", "Suppression des données", "Augmentation des erreurs humaines"],
        correctAnswer: 1
      },
      {
        id: "m16",
        text: "Quel framework est utilisé pour servir des modèles ML en production ?",
        options: ["FastAPI", "Matplotlib", "Seaborn", "NumPy"],
        correctAnswer: 0
      },
      {
        id: "m17",
        text: "Quel outil est utilisé pour la conteneurisation des applications ML ?",
        options: ["Docker", "Git", "NumPy", "Airflow"],
        correctAnswer: 0
      },
      {
        id: "m18",
        text: "Que signifie CI/CD ?",
        options: ["Continuous Integration / Continuous Deployment", "Centralized Information / Controlled Data", "Code Integration / Code Development", "Continuous Inspection / Code Delivery"],
        correctAnswer: 0
      },
      {
        id: "m19",
        text: "Quel outil est couramment utilisé pour la CI/CD ?",
        options: ["GitHub Actions", "NumPy", "Matplotlib", "Pandas"],
        correctAnswer: 0
      },
      {
        id: "m20",
        text: "Quel est l'objectif principal de la Continuous Integration (CI) ?",
        options: ["Déployer les modèles en production", "Tester et intégrer automatiquement les modifications du code", "Visualiser les données", "Nettoyer les données"],
        correctAnswer: 1
      },
      {
        id: "m21",
        text: "Quel est l'objectif principal de la Continuous Deployment (CD) ?",
        options: ["Supprimer les modèles", "Déployer automatiquement les modèles validés", "Nettoyer les données", "Créer des graphiques"],
        correctAnswer: 1
      },
      {
        id: "m25",
        text: "Quel type de test est spécifique au MLOps ?",
        options: ["Tests unitaires uniquement", "Tests de dérive des données", "Tests d'interface graphique", "Tests HTML"],
        correctAnswer: 1
      },
      {
        id: "m26",
        text: "Qu'est-ce que le data drift ?",
        options: ["Changement dans la distribution des données d'entrée", "Diminution de la taille des données", "Suppression des données", "Augmentation de la mémoire"],
        correctAnswer: 0
      },
      {
        id: "m27",
        text: "Qu'est-ce que le concept drift ?",
        options: ["Changement dans la relation entre les variables d'entrée et la cible", "Changement du code", "Augmentation du stockage", "Suppression des modèles"],
        correctAnswer: 0
      },
      {
        id: "m28",
        text: "Quel outil est utilisé pour le monitoring des métriques système ?",
        options: ["Prometheus", "Pandas", "NumPy", "Seaborn"],
        correctAnswer: 0
      },
      {
        id: "m29",
        text: "Quel outil est utilisé pour la visualisation des métriques de monitoring ?",
        options: ["Grafana", "Flask", "Git", "OpenCV"],
        correctAnswer: 0
      },
      {
        id: "m30",
        text: "Quelle action doit être entreprise lorsque la performance du modèle diminue ?",
        options: ["Supprimer les données", "Réentraîner le modèle", "Désactiver le système", "Modifier l'interface utilisateur"],
        correctAnswer: 1
      },
      {
        id: "m31",
        text: "Quel concept permet de suivre l'origine et l'historique des données ?",
        options: ["Data Lineage", "Data Mining", "Data Cleaning", "Data Scraping"],
        correctAnswer: 0
      },
      {
        id: "m32",
        text: "Quelle pratique garantit la reproductibilité des expériences ML ?",
        options: ["Versioning du code, des données et des modèles", "Suppression des logs", "Utilisation d'un seul modèle", "Entraînement manuel"],
        correctAnswer: 0
      },
      {
        id: "m33",
        text: "Quel est le rôle principal des métadonnées dans un Model Registry ?",
        options: ["Stocker uniquement le code", "Fournir des informations sur les versions et performances des modèles", "Supprimer les modèles", "Visualiser les données"],
        correctAnswer: 1
      },
      {
        id: "m34",
        text: "Quelle pratique améliore la sécurité des modèles en production ?",
        options: ["Authentification et autorisation des API", "Suppression des journaux", "Partage public des modèles", "Désactivation du monitoring"],
        correctAnswer: 0
      },
      {
        id: "m35",
        text: "Quel règlement européen encadre la protection des données personnelles ?",
        options: ["ISO 9001", "RGPD (GDPR)", "TCP/IP", "HTML5"],
        correctAnswer: 1
      },
      {
        id: "m36",
        text: "Quelle est la principale différence entre ETL et ELT ?",
        options: ["L'ETL transforme les données avant le chargement, l'ELT après", "L'ETL est plus rapide", "L'ELT ne charge pas les données", "Il n'y a aucune différence"],
        correctAnswer: 0
      },
      {
        id: "m37",
        text: "Quelle approche permet d'automatiser le réentraînement des modèles avec de nouvelles données ?",
        options: ["Pipelines automatisés", "Entraînement manuel", "Archivage des données", "Visualisation"],
        correctAnswer: 0
      },
      {
        id: "m38",
        text: "Quel est l'avantage principal des Feature Stores ?",
        options: ["Visualiser les données", "Centraliser et réutiliser les caractéristiques des modèles", "Supprimer les données", "Créer des interfaces"],
        correctAnswer: 1
      },
      {
        id: "m39",
        text: "Quel outil est spécialisé dans la gestion des features ?",
        options: ["Feast", "NumPy", "Matplotlib", "Git"],
        correctAnswer: 0
      },
      {
        id: "m40",
        text: "Quel est l'objectif principal du shadow deployment ?",
        options: ["Remplacer immédiatement l'ancien modèle", "Tester un modèle en parallèle sans impacter les utilisateurs", "Supprimer les anciens modèles", "Réduire la taille des données"],
        correctAnswer: 1
      },
      {
        id: "m41",
        text: "Votre modèle montre une baisse progressive de précision. Quelle est la meilleure action ?",
        options: ["Supprimer le modèle", "Mettre en place un système de détection de dérive et réentraîner", "Ignorer le problème", "Modifier l'interface utilisateur"],
        correctAnswer: 1
      },
      {
        id: "m42",
        text: "Comment garantir que chaque déploiement de modèle est reproductible ?",
        options: ["Versionner uniquement le code", "Versionner le code, les données et les modèles", "Sauvegarder uniquement les résultats", "Utiliser un seul environnement"],
        correctAnswer: 1
      },
      {
        id: "m43",
        text: "Dans un pipeline MLOps, quel composant est responsable de l'automatisation ?",
        options: ["Orchestrateur", "Navigateur", "Pare-feu", "Compilateur"],
        correctAnswer: 0
      },
      {
        id: "m44",
        text: "Comment déployer un modèle avec une latence très faible pour des prédictions en temps réel ?",
        options: ["Batch Inference", "Online Inference via API", "Entraînement manuel", "Archivage des données"],
        correctAnswer: 1
      },
      {
        id: "m45",
        text: "Quel indicateur permet de mesurer la rapidité de réponse d'un service de prédiction ?",
        options: ["Accuracy", "Latence", "Recall", "F1-score"],
        correctAnswer: 1
      },
      {
        id: "m46",
        text: "Quel est le rôle principal d'un Feature Store dans un environnement MLOps ?",
        options: ["Visualiser les modèles", "Stocker et servir les features de manière cohérente", "Déployer les modèles", "Supprimer les données"],
        correctAnswer: 1
      },
      {
        id: "m47",
        text: "Quelle affirmation décrit le mieux le MLOps ?",
        options: ["Une méthode pour remplacer le machine learning", "Un ensemble de pratiques pour industrialiser le cycle de vie des modèles ML", "Un outil de visualisation", "Une base de données"],
        correctAnswer: 1
      },
      {
        id: "m48",
        text: "Quel composant permet de suivre les performances d'un modèle au fil du temps ?",
        options: ["Monitoring", "Compilation", "Indexation", "Encodage"],
        correctAnswer: 0
      }
    ]
  },
  {
    id: "docker",
    name: "Docker",
    description: "Conteneurisation & Déploiement",
    color: "#03a9f4",
    questions: [
      {
        id: "d1",
        text: "Quel est le principal objectif de Docker ?",
        options: ["Virtualiser un système d'exploitation complet", "Automatiser les tests unitaires", "Conteneuriser les applications pour assurer leur portabilité", "Gérer les bases de données"],
        correctAnswer: 2
      },
      {
        id: "d2",
        text: "Quel composant permet de créer et de gérer les conteneurs Docker ?",
        options: ["Docker Engine", "Docker Hub", "Kubernetes", "Git"],
        correctAnswer: 0
      },
      {
        id: "d3",
        text: "Quelle commande permet de vérifier la version de Docker installée ?",
        options: ["docker -v", "docker version", "docker info", "docker check"],
        correctAnswer: 1
      },
      {
        id: "d4",
        text: "Quelle est la différence principale entre une image et un conteneur ?",
        options: ["Une image est exécutable, un conteneur ne l'est pas", "Un conteneur est une instance en cours d'exécution d'une image", "Une image contient des données temporaires", "Il n'y a aucune différence"],
        correctAnswer: 1
      },
      {
        id: "d5",
        text: "Où sont stockées les images Docker publiques ?",
        options: ["GitHub", "Docker Hub", "Kubernetes", "Jenkins"],
        correctAnswer: 1
      },
      {
        id: "d6",
        text: "Quelle commande permet de télécharger une image depuis Docker Hub ?",
        options: ["docker fetch", "docker get", "docker pull", "docker download"],
        correctAnswer: 2
      },
      {
        id: "d7",
        text: "Quelle commande permet de lister les conteneurs en cours d'exécution ?",
        options: ["docker ps", "docker list", "docker containers", "docker run"],
        correctAnswer: 0
      },
      {
        id: "d8",
        text: "Quelle commande permet de lancer un conteneur à partir d'une image ?",
        options: ["docker start", "docker build", "docker run", "docker exec"],
        correctAnswer: 2
      },
      {
        id: "d9",
        text: "Quelle commande permet d'arrêter un conteneur en cours d'exécution ?",
        options: ["docker pause", "docker stop", "docker killall", "docker down"],
        correctAnswer: 1
      },
      {
        id: "d10",
        text: "Quelle commande permet de supprimer un conteneur ?",
        options: ["docker delete", "docker rm", "docker remove", "docker clear"],
        correctAnswer: 1
      },
      {
        id: "d11",
        text: "Quel fichier est utilisé pour construire une image Docker ?",
        options: ["docker-compose.yml", "Dockerfile", "requirements.txt", "config.yml"],
        correctAnswer: 1
      },
      {
        id: "d12",
        text: "Quelle instruction permet de spécifier l'image de base dans un Dockerfile ?",
        options: ["BASE", "FROM", "START", "IMAGE"],
        correctAnswer: 1
      },
      {
        id: "d13",
        text: "Quelle instruction permet de copier des fichiers locaux dans l'image ?",
        options: ["ADD ou COPY", "MOVE", "TRANSFER", "IMPORT"],
        correctAnswer: 0
      },
      {
        id: "d14",
        text: "Quelle instruction permet d'exécuter une commande lors de la construction de l'image ?",
        options: ["EXEC", "RUN", "CMD", "START"],
        correctAnswer: 1
      },
      {
        id: "d15",
        text: "Quelle instruction définit la commande exécutée au démarrage du conteneur ?",
        options: ["RUN", "CMD", "COPY", "BUILD"],
        correctAnswer: 1
      },
      {
        id: "d16",
        text: "Quelle option permet de mapper un port du conteneur vers la machine hôte ?",
        options: ["-m", "-p", "-v", "-e"],
        correctAnswer: 1
      },
      {
        id: "d17",
        text: "Quel fichier est utilisé pour définir des applications multi-conteneurs ?",
        options: ["Dockerfile", "compose.yml", "docker-compose.yml", "containers.yml"],
        correctAnswer: 2
      },
      {
        id: "d18",
        text: "Quelle commande permet de démarrer les services définis dans Docker Compose ?",
        options: ["docker compose start", "docker-compose run", "docker compose up", "docker compose build"],
        correctAnswer: 2
      },
      {
        id: "d19",
        text: "Quelle commande permet d'arrêter et de supprimer les conteneurs créés par Docker Compose ?",
        options: ["docker compose stop", "docker compose down", "docker compose remove", "docker compose delete"],
        correctAnswer: 1
      },
      {
        id: "d20",
        text: "Quelle section d'un fichier docker-compose.yml permet de définir les conteneurs ?",
        options: ["containers", "services", "applications", "instances"],
        correctAnswer: 1
      },
      {
        id: "d21",
        text: "Quelle section permet de définir des volumes dans Docker Compose ?",
        options: ["storage", "volumes", "data", "mounts"],
        correctAnswer: 1
      },
      {
        id: "d22",
        text: "Quelle commande permet de construire une image à partir d'un Dockerfile ?",
        options: ["docker create", "docker build", "docker make", "docker compile"],
        correctAnswer: 1
      },
      {
        id: "d23",
        text: "Quelle commande permet de lister les images locales ?",
        options: ["docker images", "docker list images", "docker show", "docker img"],
        correctAnswer: 0
      },
      {
        id: "d24",
        text: "Quelle commande permet de supprimer une image Docker ?",
        options: ["docker delete image", "docker rmi", "docker remove image", "docker clean"],
        correctAnswer: 1
      },
      {
        id: "d25",
        text: "Quelle commande permet d'envoyer une image vers Docker Hub ?",
        options: ["docker upload", "docker push", "docker send", "docker publish"],
        correctAnswer: 1
      },
      {
        id: "d26",
        text: "Quelle commande permet d'attribuer un tag à une image ?",
        options: ["docker mark", "docker label", "docker tag", "docker name"],
        correctAnswer: 2
      },
      {
        id: "d27",
        text: "Quel est l'avantage principal de Docker dans un workflow MLOps ?",
        options: ["Augmenter la taille des données", "Assurer la reproductibilité des environnements", "Remplacer les modèles ML", "Supprimer les dépendances"],
        correctAnswer: 1
      },
      {
        id: "d28",
        text: "Quelle commande permet d'exécuter une commande dans un conteneur en cours d'exécution ?",
        options: ["docker exec", "docker attach", "docker connect", "docker access"],
        correctAnswer: 0
      },
      {
        id: "d29",
        text: "Quel est l'objectif principal d'un fichier .dockerignore ?",
        options: ["Ignorer certains fichiers lors du build de l'image", "Ignorer les conteneurs arrêtés", "Améliorer la sécurité réseau", "Supprimer les volumes"],
        correctAnswer: 0
      }
    ]
  },
  {
    id: "fastapi",
    name: "FastAPI",
    description: "API & Inférence ML",
    color: "#ff9800",
    questions: [
      {
        id: "f1",
        text: "Qu'est-ce que FastAPI ?",
        options: ["Une bibliothèque de visualisation", "Un framework web pour créer des API en Python", "Un système de gestion de bases de données", "Un outil de conteneurisation"],
        correctAnswer: 1
      },
      {
        id: "f2",
        text: "Sur quel standard FastAPI repose-t-il pour la gestion des requêtes asynchrones ?",
        options: ["WSGI", "ASGI", "CGI", "REST"],
        correctAnswer: 1
      },
      {
        id: "f3",
        text: "Quelle bibliothèque est utilisée par FastAPI pour la validation des données ?",
        options: ["NumPy", "Pandas", "Pydantic", "Matplotlib"],
        correctAnswer: 2
      },
      {
        id: "f4",
        text: "Quel serveur ASGI est couramment utilisé pour exécuter une application FastAPI ?",
        options: ["Gunicorn", "Uvicorn", "Apache", "Nginx"],
        correctAnswer: 1
      },
      {
        id: "f5",
        text: "Quelle instruction permet de créer une application FastAPI ?",
        options: ["app = Flask()", "app = FastAPI()", "create_app()", "app = API()"],
        correctAnswer: 1
      },
      {
        id: "f6",
        text: "Quelle méthode HTTP est utilisée pour récupérer des données ?",
        options: ["POST", "GET", "PUT", "DELETE"],
        correctAnswer: 1
      },
      {
        id: "f7",
        text: "Quelle annotation permet de définir une route GET dans FastAPI ?",
        options: ["@app.route()", "@app.get()", "@app.request()", "@app.fetch()"],
        correctAnswer: 1
      },
      {
        id: "f8",
        text: "Comment définir un paramètre de chemin (path parameter) ?",
        options: ["/items?id=1", "/items/{item_id}", "/items/<item_id>", "/items:item_id"],
        correctAnswer: 1
      },
      {
        id: "f9",
        text: "Quelle méthode HTTP est généralement utilisée pour créer une ressource ?",
        options: ["GET", "POST", "DELETE", "PATCH"],
        correctAnswer: 1
      },
      {
        id: "f10",
        text: "Quelle méthode HTTP permet de supprimer une ressource ?",
        options: ["PUT", "DELETE", "POST", "GET"],
        correctAnswer: 1
      },
      {
        id: "f11",
        text: "Quelle classe doit être héritée pour définir un modèle de données dans FastAPI ?",
        options: ["BaseModel", "DataModel", "Schema", "Model"],
        correctAnswer: 0
      },
      {
        id: "f12",
        text: "Quel est l'avantage principal de Pydantic ?",
        options: ["Gestion des bases de données", "Validation automatique des données et typage", "Visualisation des données", "Gestion des conteneurs"],
        correctAnswer: 1
      },
      {
        id: "f13",
        text: "Comment définir un champ optionnel dans un modèle Pydantic ?",
        options: ["age: int = None", "age: Optional[int] = None", "age: int?", "age = optional(int)"],
        correctAnswer: 1
      },
      {
        id: "f14",
        text: "Quelle fonction permet de définir des paramètres de requête avec validation ?",
        options: ["Query()", "Param()", "RequestParam()", "Validate()"],
        correctAnswer: 0
      },
      {
        id: "f15",
        text: "Quelle fonction est utilisée pour définir des données envoyées dans le corps d'une requête ?",
        options: ["Body()", "Payload()", "Data()", "Content()"],
        correctAnswer: 0
      },
      {
        id: "f16",
        text: "Quelle URL permet d'accéder à la documentation interactive Swagger ?",
        options: ["/docs", "/swagger", "/api-docs", "/documentation"],
        correctAnswer: 0
      },
      {
        id: "f17",
        text: "Quel code HTTP est généralement utilisé pour une création réussie ?",
        options: ["200", "201", "204", "301"],
        correctAnswer: 1
      },
      {
        id: "f18",
        text: "Quel mot-clé permet de définir une fonction asynchrone ?",
        options: ["async", "await", "thread", "parallel"],
        correctAnswer: 0
      },
      {
        id: "f19",
        text: "Quel mécanisme est couramment utilisé pour sécuriser les API FastAPI ?",
        options: ["JWT (JSON Web Token)", "FTP", "SMTP", "XML"],
        correctAnswer: 0
      },
      {
        id: "f20",
        text: "Quel est l'avantage principal de l'asynchronisme dans FastAPI ?",
        options: ["Amélioration de l'interface graphique", "Gestion efficace de nombreuses requêtes simultanées", "Réduction de la taille du code", "Remplacement des bases de données"],
        correctAnswer: 1
      },
      {
        id: "f21",
        text: "Quel en-tête HTTP est utilisé pour transmettre un token JWT ?",
        options: ["Authentication", "Authorization", "Token", "Secure"],
        correctAnswer: 1
      },
      {
        id: "f22",
        text: "Quelle commande permet de lancer une application FastAPI avec rechargement automatique ?",
        options: ["uvicorn main:app --reload", "fastapi run main", "python main.py", "api start"],
        correctAnswer: 0
      },
      {
        id: "f23",
        text: "Quel code HTTP correspond à un accès non autorisé ?",
        options: ["200", "401", "404", "500"],
        correctAnswer: 1
      },
      {
        id: "f24",
        text: "Pourquoi FastAPI est-il particulièrement adapté au déploiement de modèles ML ?",
        options: ["Il remplace les bibliothèques ML", "Il permet de créer rapidement des API performantes pour l'inférence", "Il entraîne les modèles automatiquement", "Il remplace Docker"],
        correctAnswer: 1
      },
      {
        id: "f25",
        text: "Quelle méthode HTTP est généralement utilisée pour envoyer des données à un modèle ML pour prédiction ?",
        options: ["GET", "POST", "DELETE", "OPTIONS"],
        correctAnswer: 1
      },
      {
        id: "f26",
        text: "Quel format de données est le plus couramment utilisé pour les échanges avec une API FastAPI ?",
        options: ["XML", "CSV", "JSON", "TXT"],
        correctAnswer: 2
      },
      {
        id: "f27",
        text: "Quelle solution est souvent utilisée pour conteneuriser une application FastAPI ?",
        options: ["Kubernetes uniquement", "Docker", "Hadoop", "Spark"],
        correctAnswer: 1
      },
      {
        id: "f28",
        text: "Quelle combinaison est la plus courante pour déployer une API de machine learning en production ?",
        options: ["FastAPI + Docker + Uvicorn/Gunicorn", "FastAPI + Excel", "FastAPI + FTP", "FastAPI + Notepad"],
        correctAnswer: 0
      }
    ]
  },
  {
    id: "numpy",
    name: "NumPy",
    description: "Arrays & Calcul Vectorisé",
    color: "#03a9f4",
    questions: [
      { id: "nu1", text: "Quel est le principal objet utilisé par NumPy ?", options: ["List", "DataFrame", "ndarray", "Series"], correctAnswer: 2 },
      { id: "nu2", text: "Quelle fonction crée un tableau rempli de zéros ?", options: ["np.empty()", "np.zeros()", "np.null()", "np.none()"], correctAnswer: 1 },
      { id: "nu3", text: "Quelle est la forme de np.zeros((3,4)) ?", options: ["(4,3)", "(3,4)", "(12,)", "(3,)"], correctAnswer: 1 },
      { id: "nu4", text: "Quelle fonction crée une matrice identité ?", options: ["np.eye()", "np.identity_matrix()", "np.ones_diag()", "np.diagones()"], correctAnswer: 0 },
      { id: "nu5", text: "Que retourne arr.ndim ?", options: ["Nombre d'éléments", "Nombre de dimensions", "Forme", "Type"], correctAnswer: 1 },
      { id: "nu6", text: "Quelle opération multiplie tous les éléments par 2 ?", options: ["arr * 2", "arr.multiply(2)", "np.mul(arr)", "arr.scale()"], correctAnswer: 0 },
      { id: "nu7", text: "Que fait reshape() ?", options: ["Trie les données", "Change la forme", "Supprime des données", "Multiplie les valeurs"], correctAnswer: 1 },
      { id: "nu8", text: "Que retourne arr.shape ?", options: ["Type", "Dimensions (lignes, colonnes)", "Taille mémoire", "Valeurs"], correctAnswer: 1 },
      { id: "nu9", text: "Que fait arr[:, 1] ?", options: ["Première ligne", "Deuxième colonne", "Première colonne", "Diagonale"], correctAnswer: 1 },
      { id: "nu10", text: "Que signifie broadcasting ?", options: ["Copier un tableau", "Adapter les dimensions automatiquement", "Trier un tableau", "Fusionner fichiers"], correctAnswer: 1 },
      { id: "nu11", text: "Que retourne np.mean(arr) ?", options: ["Somme", "Moyenne", "Médiane", "Max"], correctAnswer: 1 },
      { id: "nu12", text: "Quelle fonction détecte les NaN ?", options: ["np.isnan()", "np.nanfind()", "np.detect_nan()", "np.check_nan()"], correctAnswer: 0 },
      { id: "nu13", text: "Comment remplacer les NaN par 0 ?", options: ["np.nan_to_num()", "np.fillna()", "np.clean_nan()", "np.replace_nan()"], correctAnswer: 0 },
      { id: "nu14", text: "Résultat de np.array([1, 2.0, \"a\"]) ?", options: ["int", "float", "object / string", "error"], correctAnswer: 2 },
      { id: "nu15", text: "Quelle fonction génère une suite de nombres réguliers ?", options: ["np.arange()", "np.linspace()", "Les deux", "np.range()"], correctAnswer: 2 },
      { id: "nu16", text: "Que fait flatten() ?", options: ["Trie", "Aplatit en 1D", "Multiplie", "Filtre"], correctAnswer: 1 },
      { id: "nu17", text: "Que retourne np.dot() ?", options: ["Produit scalaire", "Somme", "Moyenne", "Différence"], correctAnswer: 0 },
      { id: "nu18", text: "Que fait np.eye(3) ?", options: ["Zéros", "Matrice identité 3×3", "Random", "Vide"], correctAnswer: 1 },
      { id: "nu19", text: "NumPy permet :", options: ["Multi-types dans un array", "Calcul vectorisé", "Python lent", "Sans opérations math"], correctAnswer: 1 },
      { id: "nu20", text: "Quelle affirmation est vraie ?", options: ["NumPy est lent", "NumPy est optimisé pour calcul matriciel", "NumPy ne fait pas d'algèbre", "NumPy est une base de données"], correctAnswer: 1 },
      { id: "nu21", text: "Quelle fonction crée un tableau non initialisé ?", options: ["np.zeros()", "np.empty()", "np.none()", "np.null()"], correctAnswer: 1 },
      { id: "nu22", text: "Que fait np.ones((2,3)) ?", options: ["Tableau de 0", "Tableau de 1", "Tableau vide", "Matrice identité"], correctAnswer: 1 },
      { id: "nu23", text: "Que retourne np.array([1,2,3]).dtype ?", options: ["Shape du tableau", "Type des données", "Taille mémoire", "Dimensions"], correctAnswer: 1 },
      { id: "nu24", text: "Que retourne arr[1:4] ?", options: ["Éléments 1 à 3", "Éléments 1 à 4 inclus", "Première ligne", "Dernière ligne"], correctAnswer: 0 },
      { id: "nu25", text: "Que fait arr[-1] ?", options: ["Premier élément", "Dernier élément", "Inverse le tableau", "Erreur"], correctAnswer: 1 },
      { id: "nu26", text: "Que signifie arr[:, :] ?", options: ["Copie complète du tableau", "Première colonne", "Dernière ligne", "Diagonale"], correctAnswer: 0 },
      { id: "nu27", text: "Que fait arr[::2] ?", options: ["Prend tous les éléments", "Prend un élément sur deux", "Inverse le tableau", "Supprime les doublons"], correctAnswer: 1 },
      { id: "nu28", text: "Que fait arr.T ?", options: ["Trie le tableau", "Transpose le tableau", "Aplatit le tableau", "Copie le tableau"], correctAnswer: 1 },
      { id: "nu29", text: "Condition pour utiliser reshape() ?", options: ["Nb d'éléments doit rester identique", "Tableau doit être carré", "Tableau doit être vide", "reshape change les valeurs"], correctAnswer: 0 },
      { id: "nu30", text: "Que fait np.ravel() ?", options: ["Trie", "Aplatit en 1D", "Multiplie", "Supprime les valeurs"], correctAnswer: 1 },
      { id: "nu31", text: "Que fait np.sum(arr) ?", options: ["Moyenne", "Somme totale", "Max", "Min"], correctAnswer: 1 },
      { id: "nu32", text: "Que fait np.max(arr) ?", options: ["Moyenne", "Valeur minimale", "Valeur maximale", "Somme"], correctAnswer: 2 },
      { id: "nu33", text: "Que fait np.std(arr) ?", options: ["Somme", "Variance", "Écart-type", "Moyenne"], correctAnswer: 2 },
      { id: "nu34", text: "Que fait np.var(arr) ?", options: ["Variance", "Écart-type", "Moyenne", "Somme"], correctAnswer: 0 },
      { id: "nu35", text: "Résultat de np.array([1, \"2\", 3]) ?", options: ["Tous int", "Tous string", "Erreur", "Mélange de types"], correctAnswer: 1 },
      { id: "nu36", text: "Que signifie le broadcasting ?", options: ["Copier un tableau", "Adapter automatiquement les dimensions", "Fusionner des fichiers", "Trier les valeurs"], correctAnswer: 1 },
      { id: "nu37", text: "Que fait np.concatenate() ?", options: ["Multiplie", "Concatène des tableaux", "Trie", "Réduit dimension"], correctAnswer: 1 },
      { id: "nu38", text: "Différence entre vstack et hstack ?", options: ["Aucune différence", "vstack vertical, hstack horizontal", "hstack vertical, vstack diagonal", "vstack supprime des données"], correctAnswer: 1 },
      { id: "nu39", text: "Que fait np.where(condition) ?", options: ["Trie", "Retourne les indices où la condition est vraie", "Supprime des valeurs", "Remplace NaN"], correctAnswer: 1 },
      { id: "nu40", text: "Quelle affirmation est vraie ? (NumPy)", options: ["NumPy est lent pour les calculs", "NumPy utilise des boucles Python", "NumPy est optimisé pour calcul vectorisé", "NumPy ne supporte pas les matrices"], correctAnswer: 2 }
    ]
  },
  {
    id: "pandas",
    name: "Pandas",
    description: "DataFrames & Analyse",
    color: "#9575cd",
    questions: [
      { id: "pa1", text: "Quelle structure de données Pandas est bidimensionnelle ?", options: ["Series", "DataFrame", "ndarray", "Index"], correctAnswer: 1 },
      { id: "pa2", text: "Quelle fonction permet de lire un fichier CSV ?", options: ["pd.load_csv()", "pd.read_csv()", "pd.open_csv()", "pd.import_csv()"], correctAnswer: 1 },
      { id: "pa3", text: "Que retourne df.shape ?", options: ["Les noms des colonnes", "Nb de lignes et de colonnes", "Les types de données", "Les statistiques descriptives"], correctAnswer: 1 },
      { id: "pa4", text: "Quelle commande sélectionne la colonne \"Age\" ?", options: ["df.Age()", "df[\"Age\"]", "df(Age)", "df.get(Age)"], correctAnswer: 1 },
      { id: "pa5", text: "Quelle commande affiche les 5 premières lignes ?", options: ["df.first()", "df.head()", "df.top()", "df.preview()"], correctAnswer: 1 },
      { id: "pa6", text: "Accès à la 4ᵉ ligne et 2ᵉ colonne (index 0) ?", options: ["A[4,2]", "A.iloc[4,2]", "A.iloc[3,1]", "A[3,1]"], correctAnswer: 1 },
      { id: "pa7", text: "Identifier les clients âgés de plus de 18 ans dans age_df ?", options: ["age_df[age_df[\"Age\"] > 18]", "age_df[\"Age\"] > 18", "age_df > 18", "age_df[\"Name\", age_df[\"Age\"] > 18]"], correctAnswer: 0 },
      { id: "pa8", text: "Compter le nombre de clients pour chaque âge ?", options: ["age_df.groupby(\"Age\").size()", "age_df.groupby(\"Name\", \"Age\").size()", "age_df[age_df.groupby(\"Name\", \"Age\")].size()", "age_df[age_df.groupby(\"Age\")].size()"], correctAnswer: 0 },
      { id: "pa9", text: "Moyenne de sentiment_score et response_time par catégorie ?", options: ["groupby().agg({\"sentiment_score\":\"mean\",...})", "pivot_table(values=[...], index=\"cat\", aggfunc=\"mean\")", "groupby()[\"score\", \"time\"].mean()", "A et B"], correctAnswer: 3 },
      { id: "pa10", text: "Quelle fonction détecte les valeurs manquantes ?", options: ["df.isnan()", "df.isna()", "df.isnulls()", "df.missing()"], correctAnswer: 1 },
      { id: "pa11", text: "Comment remplacer les valeurs manquantes par 0 ?", options: ["df.fillna(0)", "df.replace_na(0)", "df.nan_to_zero()", "df.clean(0)"], correctAnswer: 0 },
      { id: "pa12", text: "Supprimer les lignes contenant des valeurs manquantes ?", options: ["df.remove_na()", "df.dropna()", "df.delete_na()", "df.clean_na()"], correctAnswer: 1 },
      { id: "pa13", text: "Compter les occurrences d'une valeur dans une colonne ?", options: ["df.count_values()", "df.value_counts()", "df[\"Age\"].value_counts()", "df.count()"], correctAnswer: 2 },
      { id: "pa14", text: "Trier un DataFrame selon la colonne \"Age\" ?", options: ["df.sort(\"Age\")", "df.sort_values(by=\"Age\")", "df.order(\"Age\")", "df.arrange(\"Age\")"], correctAnswer: 1 },
      { id: "pa15", text: "Fusionner deux DataFrames sur une clé commune ?", options: ["pd.concat()", "pd.merge()", "df.combine()", "df.union()"], correctAnswer: 1 },
      { id: "pa16", text: "Concaténer deux DataFrames verticalement ?", options: ["pd.merge()", "pd.concat()", "df.join()", "pd.stack()"], correctAnswer: 1 },
      { id: "pa17", text: "Sélectionner plusieurs colonnes ?", options: ["df[\"Age\", \"Name\"]", "df[[\"Age\", \"Name\"]]", "df.select(\"Age\", \"Name\")", "df.columns(\"Age\", \"Name\")"], correctAnswer: 1 },
      { id: "pa18", text: "Changer le type d'une colonne ?", options: ["df.cast()", "df.astype()", "df.convert()", "df.type()"], correctAnswer: 1 },
      { id: "pa19", text: "Renommer une colonne ?", options: ["df.rename(columns={\"old\":\"new\"})", "df.change_name()", "df.columns.rename()", "df.replace_column()"], correctAnswer: 0 },
      { id: "pa20", text: "Quelle affirmation est correcte sur iloc vs loc ?", options: ["iloc utilise les étiquettes", "loc utilise les positions", "iloc utilise les positions numériques", "loc ne peut pas filtrer"], correctAnswer: 2 },
      { id: "pa21", text: "Filtrer les lignes où Age est entre 18 et 30 ?", options: ["df[(df[\"Age\"]>18) & (df[\"Age\"]<30)]", "df[df[\"Age\"]>18 or df[\"Age\"]<30]", "df.filter(Age>18<30)", "df.select(Age between 18 and 30)"], correctAnswer: 0 },
      { id: "pa22", text: "Quelle commande sélectionne des lignes avec loc ?", options: ["df.loc[0:3]", "df.iloc[\"0:3\"]", "df.get(0:3)", "df.row(0-3)"], correctAnswer: 0 },
      { id: "pa23", text: "Différence principale entre loc et iloc ?", options: ["loc utilise les positions uniquement", "iloc utilise les labels uniquement", "loc utilise les labels, iloc utilise les positions", "ils sont identiques"], correctAnswer: 2 },
      { id: "pa24", text: "Calculer la moyenne de la colonne \"Salary\" ?", options: ["df.mean(\"Salary\")", "df[\"Salary\"].mean()", "df.avg(\"Salary\")", "mean(df[\"Salary\"])"], correctAnswer: 1 },
      { id: "pa25", text: "Compter les valeurs non nulles par colonne ?", options: ["df.count()", "df.size()", "df.length()", "df.value_count()"], correctAnswer: 0 },
      { id: "pa26", text: "Que fait groupby() en Pandas ?", options: ["Trie les données", "Supprime les doublons", "Regroupe les données selon une clé", "Filtre les valeurs nulles"], correctAnswer: 2 },
      { id: "pa27", text: "Commande correcte pour plusieurs agrégations ?", options: ["df.groupby(\"Age\").agg([\"mean\", \"sum\"])", "df.group(\"Age\").mean()", "df.agg_group(\"Age\")", "df.aggregate_all(\"Age\")"], correctAnswer: 0 },
      { id: "pa28", text: "Faire une jointure interne ?", options: ["pd.join()", "pd.merge(..., how=\"inner\")", "pd.concat()", "pd.combine()"], correctAnswer: 1 },
      { id: "pa29", text: "Différence entre merge et concat ?", options: ["merge combine verticalement", "concat combine horizontalement uniquement", "merge fait des jointures basées sur des clés", "ils sont identiques"], correctAnswer: 2 },
      { id: "pa30", text: "Quelle commande concatène horizontalement ?", options: ["pd.concat(axis=1)", "pd.merge(axis=1)", "pd.join(axis=0)", "pd.stack(axis=1)"], correctAnswer: 0 },
      { id: "pa31", text: "Appliquer une fonction personnalisée sur une colonne ?", options: ["apply()", "map()", "transform()", "Toutes les réponses"], correctAnswer: 3 },
      { id: "pa32", text: "Différence entre apply et map ?", options: ["map fonctionne sur DataFrame complet", "apply est plus général", "map fonctionne sur Series uniquement", "B et C"], correctAnswer: 3 },
      { id: "pa33", text: "Supprimer les doublons ?", options: ["df.drop_duplicates()", "df.remove_duplicates()", "df.unique()", "df.clean_duplicates()"], correctAnswer: 0 },
      { id: "pa34", text: "Que fait df.describe() ?", options: ["Affiche les types de colonnes", "Donne des statistiques descriptives", "Supprime les valeurs nulles", "Trie les données"], correctAnswer: 1 },
      { id: "pa35", text: "Quelle fonction crée un tableau croisé dynamique ?", options: ["pivot()", "pivot_table()", "group_table()", "cross_tab()"], correctAnswer: 1 },
      { id: "pa36", text: "Transformer une colonne en index ?", options: ["df.set_index(\"Age\")", "df.index(\"Age\")", "df.to_index(\"Age\")", "df.make_index(\"Age\")"], correctAnswer: 0 },
      { id: "pa37", text: "Remettre l'index par défaut ?", options: ["df.reset_index()", "df.drop_index()", "df.to_default()", "df.index_reset()"], correctAnswer: 0 },
      { id: "pa38", text: "Retourner uniquement les colonnes numériques ?", options: ["df.select_dtypes(include=\"number\")", "df.numeric_only()", "df.get_numbers()", "df.dtypes(\"number\")"], correctAnswer: 0 },
      { id: "pa39", text: "Appliquer une fonction sur chaque élément d'une colonne ?", options: ["apply()", "map()", "applymap()", "B et C selon le contexte"], correctAnswer: 3 },
      { id: "pa40", text: "Quelle affirmation est correcte sur Pandas ?", options: ["Pandas est basé sur NumPy", "Pandas remplace NumPy", "Pandas ne gère pas les données manquantes", "Pandas est uniquement pour la visualisation"], correctAnswer: 0 }
    ]
  },
  {
    id: "matplotlib",
    name: "Matplotlib",
    description: "Visualisation de Données",
    color: "#ffa726",
    questions: [
      { id: "ma1", text: "Quel module est utilisé pour Matplotlib ?", options: ["matplotlib.py", "matplotlib.plt", "matplotlib.pyplot", "plt.matplotlib"], correctAnswer: 2 },
      { id: "ma2", text: "Quelle commande affiche un graphique ?", options: ["plt.draw()", "plt.show()", "plt.render()", "plt.print()"], correctAnswer: 1 },
      { id: "ma3", text: "Quel type de graphique est plt.plot() ?", options: ["Histogramme", "Nuage de points", "Ligne", "Barres"], correctAnswer: 2 },
      { id: "ma4", text: "Quel graphique est utilisé pour analyser la distribution ?", options: ["scatter", "hist", "plot", "pie"], correctAnswer: 1 },
      { id: "ma5", text: "Que fait plt.scatter() ?", options: ["Histogramme", "Nuage de points", "Ligne", "Matrice"], correctAnswer: 1 },
      { id: "ma6", text: "Paramètre pour définir points et ligne dans un graphique ?", options: ["mark", "fmt", "point", "style"], correctAnswer: 1 },
      { id: "ma7", text: "Que fait bins dans un histogramme ?", options: ["Taille des points", "Nombre d'intervalles", "Couleur", "Axe Y"], correctAnswer: 1 },
      { id: "ma8", text: "Vrai ou faux : bins peut être une liste ?", options: ["Vrai", "Faux", "Ça dépend", "Non applicable"], correctAnswer: 0 },
      { id: "ma9", text: "Comment définir un titre ?", options: ["plt.title()", "plt.name()", "plt.header()", "plt.text()"], correctAnswer: 0 },
      { id: "ma10", text: "Comment activer une échelle logarithmique ?", options: ["log=True", "scale=\"log\"", "plt.log()", "log_axis=True"], correctAnswer: 1 },
      { id: "ma11", text: "Quel argument change la couleur ?", options: ["color", "shade", "paint", "style"], correctAnswer: 0 },
      { id: "ma12", text: "Quel argument change les bordures (scatter) ?", options: ["border", "edgecolors", "frame", "outline"], correctAnswer: 1 },
      { id: "ma13", text: "Que manque-t-il souvent après un plot ?", options: ["plt.draw()", "plt.show()", "plt.print()", "plt.save()"], correctAnswer: 1 },
      { id: "ma14", text: "Que représente 'r' dans \"ro-\" ?", options: ["rond", "rouge", "rotation", "random"], correctAnswer: 1 },
      { id: "ma15", text: "Que représente 'o' dans \"ro-\" ?", options: ["ligne", "point / marqueur rond", "cercle vide", "axe"], correctAnswer: 1 },
      { id: "ma16", text: "Que fait plt.xlabel() ?", options: ["titre", "Label axe X", "Label axe Y", "légende"], correctAnswer: 1 },
      { id: "ma17", text: "Quel graphique montre des relations entre variables ?", options: ["histogramme", "scatter", "pie", "bar"], correctAnswer: 1 },
      { id: "ma18", text: "Que fait plt.legend() ?", options: ["titre", "Affiche la légende", "axe", "couleur"], correctAnswer: 1 },
      { id: "ma19", text: "Quel graphique pour séries temporelles ?", options: ["scatter", "plot (ligne)", "hist", "pie"], correctAnswer: 1 },
      { id: "ma20", text: "Quelle affirmation est correcte ?", options: ["Matplotlib entraîne des modèles", "Matplotlib visualise des données", "Matplotlib remplace Pandas", "Matplotlib est une base de données"], correctAnswer: 1 },
      { id: "ma21", text: "Créer un graphique en barres verticales ?", options: ["plt.bar()", "plt.barh()", "plt.hist()", "plt.boxplot()"], correctAnswer: 0 },
      { id: "ma22", text: "Créer un graphique en barres horizontales ?", options: ["plt.bar()", "plt.barh()", "plt.hbar()", "plt.histogram()"], correctAnswer: 1 },
      { id: "ma23", text: "Ajuster la taille de la figure ?", options: ["plt.resize()", "plt.figure(figsize=(8,6))", "plt.size(8,6)", "plt.dimensions(8,6)"], correctAnswer: 1 },
      { id: "ma24", text: "Sauvegarder un graphique dans un fichier ?", options: ["plt.export()", "plt.save()", "plt.savefig()", "plt.write()"], correctAnswer: 2 },
      { id: "ma25", text: "Ajouter une grille au graphique ?", options: ["plt.grid()", "plt.mesh()", "plt.background()", "plt.lines()"], correctAnswer: 0 },
      { id: "ma26", text: "Définir les limites de l'axe X ?", options: ["plt.xaxis()", "plt.xlim()", "plt.setx()", "plt.limitx()"], correctAnswer: 1 },
      { id: "ma27", text: "Définir les limites de l'axe Y ?", options: ["plt.ylim()", "plt.yaxis()", "plt.sety()", "plt.limity()"], correctAnswer: 0 },
      { id: "ma28", text: "Créer plusieurs sous-graphiques dans une même figure ?", options: ["plt.subplot()", "plt.multiplot()", "plt.subfigure()", "plt.panel()"], correctAnswer: 0 },
      { id: "ma29", text: "Ajouter du texte à un graphique ?", options: ["plt.text()", "plt.write()", "plt.annotate_text()", "plt.label()"], correctAnswer: 0 },
      { id: "ma30", text: "Annoter un point spécifique sur un graphique ?", options: ["plt.mark()", "plt.annotate()", "plt.note()", "plt.pointer()"], correctAnswer: 1 },
      { id: "ma31", text: "Créer un diagramme en boîte (boxplot) ?", options: ["plt.box()", "plt.boxplot()", "plt.violin()", "plt.distribution()"], correctAnswer: 1 },
      { id: "ma32", text: "Créer un diagramme circulaire (pie) ?", options: ["plt.pie()", "plt.circle()", "plt.radial()", "plt.polar()"], correctAnswer: 0 },
      { id: "ma33", text: "Argument pour définir la transparence ?", options: ["opacity", "alpha", "transparency", "blend"], correctAnswer: 1 }
    ]
  },
  {
    id: "sklearn",
    name: "Scikit-learn",
    description: "ML Classique & Pipelines",
    color: "#fb8c00",
    questions: [
      { id: "sk1", text: "Quelle bibliothèque est utilisée pour le ML classique en Python ?", options: ["TensorFlow", "scikit-learn", "OpenCV", "Flask"], correctAnswer: 1 },
      { id: "sk2", text: "Que représente X dans un modèle ML classique ?", options: ["Les labels", "Les features", "Les prédictions", "Les erreurs"], correctAnswer: 1 },
      { id: "sk3", text: "Que représente y ?", options: ["Features", "Labels", "Dataset complet", "Modèle"], correctAnswer: 1 },
      { id: "sk4", text: "Quel problème est résolu par le ML supervisé ?", options: ["Données non labellisées", "Données labellisées", "Compression", "Visualisation"], correctAnswer: 1 },
      { id: "sk5", text: "Quelle fonction charge un dataset d'exemple dans sklearn ?", options: ["load_data()", "fetch_data()", "load_iris()", "get_dataset()"], correctAnswer: 2 },
      { id: "sk6", text: "Quelle fonction divise un jeu de données en train/test ?", options: ["split_data()", "train_test_split()", "data_split()", "test_train_split()"], correctAnswer: 1 },
      { id: "sk7", text: "Quelle méthode entraîne un modèle ?", options: ["train()", "fit()", "learn()", "run()"], correctAnswer: 1 },
      { id: "sk8", text: "Quelle méthode effectue des prédictions ?", options: ["predict()", "forecast()", "classify()", "estimate()"], correctAnswer: 0 },
      { id: "sk9", text: "Quelle classe permet de standardiser les données ?", options: ["MinMaxScaler", "StandardScaler", "Normalizer", "RobustScaler"], correctAnswer: 1 },
      { id: "sk10", text: "Quelle classe gère les valeurs manquantes ?", options: ["MissingHandler", "SimpleImputer", "NaNProcessor", "DataCleaner"], correctAnswer: 1 },
      { id: "sk11", text: "Technique pour convertir des variables catégorielles ?", options: ["StandardScaler", "OneHotEncoder", "PCA", "KMeans"], correctAnswer: 1 },
      { id: "sk12", text: "Quelle méthode normalise les données entre 0 et 1 ?", options: ["StandardScaler", "MinMaxScaler", "Normalizer", "RobustScaler"], correctAnswer: 1 },
      { id: "sk13", text: "PCA sert à :", options: ["classification", "réduction de dimension", "clustering", "régression"], correctAnswer: 1 },
      { id: "sk14", text: "Que fait OneHotEncoder ?", options: ["Standardisation", "Encodage catégoriel", "Régression", "Clustering"], correctAnswer: 1 },
      { id: "sk15", text: "Pourquoi utiliser StandardScaler ?", options: ["Réduire les dimensions", "Centrer et normaliser les données", "Supprimer les colonnes", "Faire du clustering"], correctAnswer: 1 },
      { id: "sk16", text: "Quel modèle est utilisé pour une régression linéaire simple ?", options: ["LogisticRegression", "LinearRegression", "KMeans", "PCA"], correctAnswer: 1 },
      { id: "sk17", text: "Quel modèle est adapté pour une classification binaire ?", options: ["LinearRegression", "LogisticRegression", "KMeans", "PCA"], correctAnswer: 1 },
      { id: "sk18", text: "Quelle métrique mesure la qualité d'une régression ?", options: ["accuracy_score", "confusion_matrix", "r2_score", "recall_score"], correctAnswer: 2 },
      { id: "sk19", text: "Quelle métrique est la plus appropriée pour une classification ?", options: ["mean_squared_error", "accuracy_score", "r2_score", "mean_absolute_error"], correctAnswer: 1 },
      { id: "sk20", text: "Quelle fonction mesure la qualité d'une régression ?", options: ["accuracy_score", "confusion_matrix", "r2_score", "recall_score"], correctAnswer: 2 },
      { id: "sk21", text: "Quel modèle est le plus adapté pour classification multiclasse ?", options: ["LogisticRegression", "LinearRegression", "PCA", "KMeans"], correctAnswer: 0 },
      { id: "sk22", text: "Que fait predict_proba() ?", options: ["Retourne des labels", "Retourne des probabilités", "Retourne des clusters", "Retourne des erreurs"], correctAnswer: 1 },
      { id: "sk23", text: "Quel paramètre de KNeighborsClassifier définit le nombre de voisins ?", options: ["neighbors", "k", "n_neighbors", "n_samples"], correctAnswer: 2 },
      { id: "sk24", text: "Dans KNN, que signifie un petit k ?", options: ["Modèle plus simple", "Modèle plus complexe et sensible au bruit", "Modèle plus stable", "Pas d'effet"], correctAnswer: 1 },
      { id: "sk25", text: "Quel est l'avantage principal de SVM ?", options: ["Très rapide sur big data", "Bon sur données non linéaires", "Ne nécessite pas de données", "Ne fait pas de classification"], correctAnswer: 1 },
      { id: "sk26", text: "Quel paramètre contrôle le kernel dans SVC ?", options: ["type", "kernel", "method", "mode"], correctAnswer: 1 },
      { id: "sk27", text: "Pour définir automatiquement le coefficient du noyau dans SVR ?", options: ["SVR()", "SVR(scale=\"auto\")", "SVR(gamma=\"auto\")", "SVR(coef0=\"scale\")"], correctAnswer: 2 },
      { id: "sk28", text: "Quel modèle est un arbre unique ?", options: ["RandomForest", "DecisionTree", "GradientBoosting", "KNN"], correctAnswer: 1 },
      { id: "sk29", text: "Quel est l'avantage de RandomForest ?", options: ["Moins précis", "Réduction du surapprentissage", "Pas de calcul", "Pas d'arbres"], correctAnswer: 1 },
      { id: "sk30", text: "Le boosting fonctionne en :", options: ["parallélisant les arbres", "corrigeant les erreurs précédentes", "supprimant les erreurs", "réduisant les features"], correctAnswer: 1 },
      { id: "sk31", text: "Quel modèle est un ensemble d'arbres de décision ?", options: ["DecisionTreeClassifier", "RandomForestClassifier", "SVC", "KMeans"], correctAnswer: 1 },
      { id: "sk32", text: "Clustering est :", options: ["supervisé", "non supervisé", "semi supervisé", "deep learning"], correctAnswer: 1 },
      { id: "sk33", text: "Quel algorithme est utilisé pour la réduction de dimension ?", options: ["KMeans", "PCA", "SVC", "RandomForest"], correctAnswer: 1 },
      { id: "sk34", text: "Quel algorithme détecte les anomalies ?", options: ["PCA", "IsolationForest", "LinearRegression", "SVC"], correctAnswer: 1 },
      { id: "sk35", text: "KMeans minimise :", options: ["accuracy", "distance intra-cluster", "loss classification", "variance cible"], correctAnswer: 1 },
      { id: "sk36", text: "Pour KMeans avec 4 clusters et 8 features, forme des centroïdes ?", options: ["(4, 8)", "(4, 120)", "(8, 120)", "(4, 8, 120)"], correctAnswer: 0 },
      { id: "sk37", text: "Quelle méthode permet la validation croisée ?", options: ["cross_val_score", "validate_model", "model_check", "test_score"], correctAnswer: 0 },
      { id: "sk38", text: "La matrice de confusion sert à :", options: ["régression", "classification", "clustering", "scaling"], correctAnswer: 1 },
      { id: "sk39", text: "Precision mesure :", options: ["vrais positifs parmi positifs prédits", "erreur globale", "variance", "clustering"], correctAnswer: 0 },
      { id: "sk40", text: "Recall mesure :", options: ["positifs retrouvés parmi tous les positifs", "erreurs globales", "clustering", "moyenne"], correctAnswer: 0 },
      { id: "sk41", text: "Cross-validation sert à :", options: ["entraîner plus vite", "évaluer robustesse", "supprimer features", "scaler données"], correctAnswer: 1 },
      { id: "sk42", text: "Quel est le meilleur signe d'overfitting ?", options: ["bonne perf train + test", "mauvaise perf train et test", "bonne perf train, mauvaise test", "mauvaise perf train, bonne test"], correctAnswer: 2 },
      { id: "sk43", text: "Lors de la création d'un pipeline, les étapes doivent être :", options: ["arguments séparés", "liste de tuples (nom, objet)", "dictionnaire", "chaîne"], correctAnswer: 1 },
      { id: "sk44", text: "Un pipeline permet :", options: ["uniquement training", "automatiser preprocessing + modèle", "supprimer données", "augmenter dataset"], correctAnswer: 1 },
      { id: "sk45", text: "GridSearchCV sert à :", options: ["clustering", "optimisation hyperparamètres", "scaling", "nettoyage"], correctAnswer: 1 },
      { id: "sk46", text: "Quelle classe est utilisée pour la recherche exhaustive d'hyperparamètres ?", options: ["ParameterSearch", "GridSearchCV", "HyperSearch", "ModelOptimizer"], correctAnswer: 1 },
      { id: "sk47", text: "Si un modèle a haute variance, que faut-il faire ?", options: ["augmenter complexité", "réduire régularisation", "utiliser plus de données ou régulariser", "supprimer test set"], correctAnswer: 2 },
      { id: "sk48", text: "Quel est le meilleur signe d'overfitting ?", options: ["bonne perf train + test", "mauvaise perf train et test", "bonne perf train, mauvaise test", "mauvaise perf train, bonne test"], correctAnswer: 2 },
      { id: "sk49", text: "Quel modèle est un ensemble d'arbres ?", options: ["DecisionTreeClassifier", "RandomForestClassifier", "SVC", "KMeans"], correctAnswer: 1 },
      { id: "sk50", text: "Quelle affirmation est correcte concernant scikit-learn ?", options: ["principalement deep learning", "pas de pipelines", "interface cohérente ML", "remplace NumPy"], correctAnswer: 2 },
      { id: "sk51", text: "Quel est l'effet principal de la régularisation en ML ?", options: ["Augmenter la complexité", "Réduire le surapprentissage", "Augmenter la variance", "Supprimer les données"], correctAnswer: 1 },
      { id: "sk52", text: "Quelle méthode ajoute une pénalité L1 ?", options: ["Ridge", "Lasso", "ElasticNet", "PCA"], correctAnswer: 1 },
      { id: "sk53", text: "Quelle méthode peut conduire à des coefficients exactement nuls ?", options: ["Ridge", "Lasso", "LogisticRegression sans régularisation", "SVM"], correctAnswer: 1 },
      { id: "sk54", text: "Dans LogisticRegression ou SVM, le paramètre C contrôle :", options: ["la vitesse du modèle", "la régularisation", "le nombre de features", "les clusters"], correctAnswer: 1 },
      { id: "sk55", text: "Dans SVM, augmenter C signifie :", options: ["plus de régularisation", "moins de régularisation et moins d'erreurs tolérées", "modèle plus simple", "réduction des features"], correctAnswer: 1 },
      { id: "sk56", text: "Le rôle du kernel dans SVM est :", options: ["scaler les données", "transformer les données pour les rendre séparables", "réduire les dimensions", "supprimer les outliers"], correctAnswer: 1 },
      { id: "sk57", text: "Un SVM avec kernel linéaire est adapté pour :", options: ["données non séparables", "données linéairement séparables", "clustering", "réduction de dimension"], correctAnswer: 1 },
      { id: "sk58", text: "F1-score est :", options: ["moyenne de precision et recall", "moyenne harmonique de precision et recall", "uniquement recall", "uniquement precision"], correctAnswer: 1 },
      { id: "sk59", text: "ROC-AUC mesure :", options: ["performance en régression", "capacité de classification globale du modèle", "clustering", "variance"], correctAnswer: 1 },
      { id: "sk60", text: "Quand utiliser F1-score plutôt que accuracy ?", options: ["classes équilibrées", "classes déséquilibrées", "régression", "clustering"], correctAnswer: 1 },
      { id: "sk61", text: "Un modèle avec haute variance signifie :", options: ["sous-apprentissage", "surapprentissage", "modèle constant", "modèle sans erreur"], correctAnswer: 1 },
      { id: "sk62", text: "Un modèle avec high bias signifie :", options: ["surapprentissage", "sous-apprentissage", "bon modèle", "clustering"], correctAnswer: 1 },
      { id: "sk63", text: "Pour réduire la variance, on peut :", options: ["augmenter complexité", "ajouter plus de données / régulariser", "supprimer test set", "supprimer features aléatoirement"], correctAnswer: 1 },
      { id: "sk64", text: "Data leakage signifie :", options: ["fuite de données de test dans l'entraînement", "suppression de données", "normalisation", "clustering"], correctAnswer: 0 },
      { id: "sk65", text: "Quel est le risque du data leakage ?", options: ["modèle plus rapide", "performance artificiellement élevée", "moins de features", "meilleure généralisation"], correctAnswer: 1 },
      { id: "sk66", text: "Dans un bon pipeline ML, le preprocessing doit être fait :", options: ["avant split", "après split uniquement sur train", "sur tout le dataset", "uniquement sur test"], correctAnswer: 1 },
      { id: "sk67", text: "predict_proba() retourne :", options: ["classes finales", "probabilités des classes", "clusters", "erreurs"], correctAnswer: 1 },
      { id: "sk68", text: "Une probabilité de 0.9 dans predict_proba signifie :", options: ["classe incertaine", "forte confiance du modèle", "erreur", "clustering"], correctAnswer: 1 },
      { id: "sk69", text: "Quel est le meilleur signe d'un bon modèle ML ?", options: ["haute accuracy train uniquement", "haute performance train et test équilibrée", "overfitting train", "faible train performance"], correctAnswer: 1 },
      { id: "sk70", text: "Quel est l'objectif principal du ML supervisé ?", options: ["découvrir clusters", "prédire une sortie à partir de données labellisées", "réduire dimensions", "nettoyer données"], correctAnswer: 1 }
    ]
  },
  {
    id: "deeplearning",
    name: "Deep Learning",
    description: "Réseaux de Neurones",
    color: "#ec4899",
    questions: [
      { id: "dl1", text: "Le Deep Learning est basé sur :", options: ["Bases de données", "Réseaux de neurones", "Algorithmes de tri", "SQL"], correctAnswer: 1 },
      { id: "dl2", text: "Un réseau de neurones est composé de :", options: ["Tables", "Neurones", "Fichiers", "Graphes SQL"], correctAnswer: 1 },
      { id: "dl3", text: "Une couche cachée sert à :", options: ["Stocker données", "Transformer les données", "Supprimer données", "Trier fichiers"], correctAnswer: 1 },
      { id: "dl4", text: "Le Deep Learning est particulièrement efficace pour :", options: ["Petits datasets", "Données non structurées", "Table SQL uniquement", "CSV simples"], correctAnswer: 1 },
      { id: "dl5", text: "Un neurone reçoit :", options: ["Images uniquement", "Entrées numériques", "Fichiers", "JSON uniquement"], correctAnswer: 1 },
      { id: "dl6", text: "La sortie d'un réseau dépend de :", options: ["uniquement les données", "poids et biais", "CPU", "mémoire disque"], correctAnswer: 1 },
      { id: "dl7", text: "Une fonction d'activation sert à :", options: ["rendre le modèle linéaire", "introduire la non-linéarité", "supprimer données", "normaliser fichiers"], correctAnswer: 1 },
      { id: "dl8", text: "Un réseau profond signifie :", options: ["1 couche", "plusieurs couches cachées", "pas de couche", "base de données"], correctAnswer: 1 },
      { id: "dl9", text: "Le Deep Learning nécessite généralement :", options: ["peu de données", "beaucoup de données", "pas de données", "données SQL uniquement"], correctAnswer: 1 },
      { id: "dl10", text: "Un neurone calcule :", options: ["x + b", "w·x + b", "x/b", "x² + b²"], correctAnswer: 1 },
      { id: "dl11", text: "ReLU signifie :", options: ["reduction linear unit", "rectified linear unit", "random linear unit", "real logic unit"], correctAnswer: 1 },
      { id: "dl12", text: "ReLU renvoie :", options: ["valeurs négatives", "0 si négatif sinon x", "uniquement 1", "valeurs aléatoires"], correctAnswer: 1 },
      { id: "dl13", text: "Sigmoid produit :", options: ["[-∞, +∞]", "[0, 1]", "[0, 10]", "[-1, 1]"], correctAnswer: 1 },
      { id: "dl14", text: "Softmax est utilisée pour :", options: ["régression", "classification multi-classes", "clustering", "normalisation SQL"], correctAnswer: 1 },
      { id: "dl15", text: "Une fonction d'activation sert à :", options: ["ajouter non-linéarité", "supprimer données", "réduire dataset", "augmenter mémoire"], correctAnswer: 0 },
      { id: "dl16", text: "Sans activation, un réseau est :", options: ["non-linéaire", "linéaire", "profond", "convolutionnel"], correctAnswer: 1 },
      { id: "dl17", text: "Un biais permet :", options: ["de décaler la sortie", "supprimer données", "augmenter dataset", "normaliser images"], correctAnswer: 0 },
      { id: "dl18", text: "Les poids sont :", options: ["constantes", "paramètres appris", "données fixes", "images"], correctAnswer: 1 },
      { id: "dl19", text: "La couche d'entrée sert à :", options: ["prédire", "recevoir les données", "optimiser modèle", "classifier"], correctAnswer: 1 },
      { id: "dl20", text: "La couche de sortie dépend :", options: ["des labels", "du problème (classification/régression)", "du dataset uniquement", "du CPU"], correctAnswer: 1 },
      { id: "dl21", text: "La loss function mesure :", options: ["performance", "erreur du modèle", "vitesse CPU", "dataset size"], correctAnswer: 1 },
      { id: "dl22", text: "Cross-entropy est utilisée pour :", options: ["régression", "classification", "clustering", "PCA"], correctAnswer: 1 },
      { id: "dl23", text: "MSE signifie :", options: ["mean squared error", "mean sample error", "matrix squared error", "model squared estimation"], correctAnswer: 0 },
      { id: "dl24", text: "L'objectif de l'entraînement est :", options: ["augmenter loss", "minimiser loss", "supprimer dataset", "augmenter features"], correctAnswer: 1 },
      { id: "dl25", text: "Backpropagation sert à :", options: ["forward prediction", "calculer gradients", "supprimer données", "augmenter réseau"], correctAnswer: 1 },
      { id: "dl26", text: "Gradient descent sert à :", options: ["augmenter erreur", "minimiser erreur", "créer dataset", "filtrer images"], correctAnswer: 1 },
      { id: "dl27", text: "Adam optimizer est :", options: ["un dataset", "un optimiseur", "une activation", "une loss"], correctAnswer: 1 },
      { id: "dl28", text: "SGD signifie :", options: ["simple gradient descent", "stochastic gradient descent", "structured gradient data", "sample gradient decoder"], correctAnswer: 1 },
      { id: "dl29", text: "Un learning rate trop élevé :", options: ["stabilise modèle", "rend apprentissage instable", "améliore précision", "réduit dataset"], correctAnswer: 1 },
      { id: "dl30", text: "Un learning rate trop faible :", options: ["accélère training", "ralentit training", "supprime erreurs", "augmente précision immédiatement"], correctAnswer: 1 },
      { id: "dl31", text: "Overfitting signifie :", options: ["bon modèle", "surapprentissage", "sous-apprentissage", "clustering"], correctAnswer: 1 },
      { id: "dl32", text: "Dropout sert à :", options: ["augmenter neurones", "éviter overfitting", "normaliser dataset", "supprimer labels"], correctAnswer: 1 },
      { id: "dl33", text: "Early stopping sert à :", options: ["arrêter trop tard", "éviter overfitting", "augmenter loss", "réduire dataset"], correctAnswer: 1 },
      { id: "dl34", text: "L2 regularization agit sur :", options: ["données", "poids", "labels", "images"], correctAnswer: 1 },
      { id: "dl35", text: "Batch size est :", options: ["nombre d'epochs", "nombre d'échantillons par batch", "nombre de features", "nombre de layers"], correctAnswer: 1 },
      { id: "dl36", text: "Une epoch correspond à :", options: ["1 batch", "passage complet du dataset", "1 neurone", "1 feature"], correctAnswer: 1 },
      { id: "dl37", text: "Mini-batch training améliore :", options: ["mémoire et convergence", "uniquement dataset", "labels", "images"], correctAnswer: 0 },
      { id: "dl38", text: "Normalisation des données permet :", options: ["ralentir modèle", "stabiliser entraînement", "supprimer features", "augmenter bruit"], correctAnswer: 1 },
      { id: "dl39", text: "Vanishing gradient affecte :", options: ["modèles simples", "réseaux profonds", "clustering", "arbres"], correctAnswer: 1 },
      { id: "dl40", text: "Exploding gradient signifie :", options: ["gradient nul", "gradient trop grand", "dataset vide", "loss nulle"], correctAnswer: 1 },
      { id: "dl41", text: "CNN est utilisé pour :", options: ["texte", "images", "SQL", "clustering"], correctAnswer: 1 },
      { id: "dl42", text: "Convolution sert à :", options: ["réduire dataset", "extraire features", "supprimer labels", "augmenter mémoire"], correctAnswer: 1 },
      { id: "dl43", text: "Pooling sert à :", options: ["augmenter taille", "réduire dimension", "ajouter bruit", "classifier"], correctAnswer: 1 },
      { id: "dl44", text: "MaxPooling sélectionne :", options: ["moyenne", "maximum", "minimum", "somme"], correctAnswer: 1 },
      { id: "dl45", text: "Flatten transforme :", options: ["2D → 1D", "1D → 2D", "texte → image", "image → texte"], correctAnswer: 0 },
      { id: "dl46", text: "CNN est meilleur que MLP pour :", options: ["images", "tables", "SQL", "logs"], correctAnswer: 0 },
      { id: "dl47", text: "Un filtre dans CNN sert à :", options: ["stocker données", "détecter motifs", "supprimer dataset", "normaliser labels"], correctAnswer: 1 },
      { id: "dl48", text: "Stride dans convolution contrôle :", options: ["taille batch", "déplacement filtre", "learning rate", "loss"], correctAnswer: 1 },
      { id: "dl49", text: "Padding sert à :", options: ["réduire image", "garder taille output", "supprimer pixels", "augmenter bruit"], correctAnswer: 1 },
      { id: "dl50", text: "Le Deep Learning est particulièrement puissant car :", options: ["nécessite peu de données", "apprend automatiquement les features", "ne nécessite pas entraînement", "fonctionne sans données"], correctAnswer: 1 }
    ]
  },
  {
    id: "nlp",
    name: "NLP",
    description: "Traitement du Langage Naturel",
    color: "#26a69a",
    questions: [
      { id: "nl1", text: "Qu'est-ce que le NLP ?", options: ["Une base de données", "Une technique de compression d'images", "Une branche de l'IA pour traiter le langage humain", "Un langage de programmation"], correctAnswer: 2 },
      { id: "nl2", text: "Quelle est la première étape du pipeline NLP avant la tokenisation ?", options: ["POS Tagging", "Sentence segmentation", "Lemmatization", "NER"], correctAnswer: 1 },
      { id: "nl3", text: "La tokenisation consiste à :", options: ["Traduire un texte", "Diviser un texte en unités appelées tokens", "Supprimer les stop words", "Classifier un document"], correctAnswer: 1 },
      { id: "nl4", text: "Quelle technique réduit un mot à sa racine linguistique ?", options: ["Parsing", "Stemming", "Encoding", "Padding"], correctAnswer: 1 },
      { id: "nl5", text: "Différence principale entre stemming et lemmatisation ?", options: ["Aucune différence", "La lemmatisation tient compte du contexte linguistique", "Le stemming est plus précis", "La lemmatisation est plus rapide"], correctAnswer: 1 },
      { id: "nl6", text: "Quelle méthode représente un texte par la fréquence des mots ?", options: ["Word2Vec", "Bag of Words", "BERT", "LSTM"], correctAnswer: 1 },
      { id: "nl7", text: "Quel est l'avantage principal du TF-IDF ?", options: ["Traduire les textes", "Donner plus d'importance aux mots rares", "Réduire la dimension des données", "Générer du texte"], correctAnswer: 1 },
      { id: "nl8", text: "Les word embeddings permettent de :", options: ["Compresser les images", "Capturer la similarité sémantique entre les mots", "Supprimer les stop words", "Traduire automatiquement"], correctAnswer: 1 },
      { id: "nl9", text: "Enrichir et dédoublonner un catalogue avec fautes de frappe ?", options: ["Embeddings de modèles pré-entraînés", "Scraping du catalogue fournisseur", "Back translation", "Blocking"], correctAnswer: 0 },
      { id: "nl10", text: "Similarité cosinus entre [0,1,1,0,1] et [1,1,0,0,1] (produit=2, normes=√3) ?", options: ["1/3", "2/5", "2/3", "3/5"], correctAnswer: 2 },
      { id: "nl11", text: "Quelle opération est un prérequis à la tokenisation des mots ?", options: ["Syntactic parsing", "Speech tagging", "Sentence segmentation", "Coreference resolution"], correctAnswer: 2 },
      { id: "nl12", text: "Le POS tagging permet de :", options: ["Identifier les entités nommées", "Déterminer la catégorie grammaticale des mots", "Traduire un texte", "Résumer un document"], correctAnswer: 1 },
      { id: "nl13", text: "La NER permet d'identifier :", options: ["Les sentiments", "Les relations syntaxiques", "Les noms de personnes, lieux ou organisations", "Les mots fréquents"], correctAnswer: 2 },
      { id: "nl14", text: "L'analyse de sentiment est utilisée pour :", options: ["Traduction automatique", "Détection d'opinion", "Compression de texte", "Clustering"], correctAnswer: 1 },
      { id: "nl15", text: "Le topic modeling sert à :", options: ["Traduire un texte", "Identifier les thèmes d'un corpus", "Supprimer les stop words", "Corriger l'orthographe"], correctAnswer: 1 },
      { id: "nl16", text: "Dans un moteur de recherche, le crawler est responsable de l'indexation ?", options: ["Vrai", "Faux — le crawler collecte, l'indexer indexe", "Parfois vrai", "Dépend du moteur"], correctAnswer: 1 },
      { id: "nl17", text: "Quel composant organise les données pour une recherche rapide ?", options: ["Crawler", "Indexer", "Parser", "Tokenizer"], correctAnswer: 1 },
      { id: "nl18", text: "Le searcher est responsable de :", options: ["Collecter les données", "Interroger l'index et retourner les résultats", "Nettoyer les données", "Entraîner les modèles"], correctAnswer: 1 },
      { id: "nl19", text: "Quel modèle est basé sur l'architecture Transformer ?", options: ["Word2Vec", "BERT", "TF-IDF", "Naive Bayes"], correctAnswer: 1 },
      { id: "nl20", text: "Quel est l'avantage principal de BERT ?", options: ["Représentations contextuelles bidirectionnelles", "Rapidité uniquement", "Réduction de dimension", "Clustering"], correctAnswer: 0 },
      { id: "nl21", text: "Quel modèle est utilisé pour la génération de texte ?", options: ["Naive Bayes", "GPT", "PCA", "K-Means"], correctAnswer: 1 },
      { id: "nl22", text: "LSTM est particulièrement adapté pour :", options: ["Images", "Données séquentielles", "Clustering", "Régression linéaire"], correctAnswer: 1 },
      { id: "nl23", text: "La traduction automatique est un exemple de :", options: ["Apprentissage supervisé", "Apprentissage non supervisé", "Clustering", "Réduction de dimension"], correctAnswer: 0 },
      { id: "nl24", text: "Quelle technique augmente les données textuelles ?", options: ["Back translation", "PCA", "Normalisation", "Tokenisation"], correctAnswer: 0 },
      { id: "nl25", text: "Métrique la plus utilisée pour évaluer un modèle de classification NLP ?", options: ["Accuracy", "F1-score", "RSS", "Silhouette score"], correctAnswer: 1 },
      { id: "nl26", text: "La similarité cosinus est comprise entre :", options: ["0 et 10", "-1 et 1", "0 et 1 uniquement", "-10 et 10"], correctAnswer: 1 },
      { id: "nl27", text: "Technique pour détecter les doublons textuels ?", options: ["Embeddings + similarité cosinus", "PCA", "K-Means uniquement", "Standardisation"], correctAnswer: 0 },
      { id: "nl28", text: "Lequel est un modèle de langage pré-entraîné ?", options: ["Random Forest", "BERT", "KNN", "Linear Regression"], correctAnswer: 1 },
      { id: "nl29", text: "Quelle bibliothèque Python est utilisée pour le NLP ?", options: ["NumPy", "NLTK", "Matplotlib", "Seaborn"], correctAnswer: 1 },
      { id: "nl30", text: "SpaCy est principalement utilisé pour :", options: ["Visualisation", "Traitement du langage naturel", "Deep Learning uniquement", "Clustering"], correctAnswer: 1 }
    ]
  },
  {
    id: "sql",
    name: "SQL",
    description: "Requêtes & Bases de Données",
    color: "#2196f3",
    questions: [
      { id: "sq1", text: "Que signifie SQL ?", options: ["Structured Query Language", "Simple Query Language", "Sequential Query Language", "Standard Question Language"], correctAnswer: 0 },
      { id: "sq2", text: "Quelle commande extrait des données d'une table ?", options: ["GET", "SELECT", "EXTRACT", "FETCH"], correctAnswer: 1 },
      { id: "sq3", text: "Quelle clause filtre les résultats ?", options: ["ORDER BY", "GROUP BY", "WHERE", "HAVING"], correctAnswer: 2 },
      { id: "sq4", text: "Sélectionner toutes les colonnes de la table clients ?", options: ["SELECT ALL FROM clients;", "SELECT * FROM clients;", "GET * FROM clients;", "FETCH clients;"], correctAnswer: 1 },
      { id: "sq5", text: "Quelle clause trie les résultats ?", options: ["GROUP BY", "SORT BY", "ORDER BY", "ARRANGE BY"], correctAnswer: 2 },
      { id: "sq6", text: "Quelle fonction compte le nombre de lignes ?", options: ["SUM()", "COUNT()", "TOTAL()", "NUMBER()"], correctAnswer: 1 },
      { id: "sq7", text: "Quelle clause supprime les doublons ?", options: ["UNIQUE", "DISTINCT", "REMOVE DUPLICATES", "DIFFERENT"], correctAnswer: 1 },
      { id: "sq8", text: "Quelle instruction ajoute une nouvelle ligne ?", options: ["ADD", "INSERT INTO", "APPEND", "CREATE ROW"], correctAnswer: 1 },
      { id: "sq9", text: "Quelle commande modifie des données existantes ?", options: ["MODIFY", "CHANGE", "UPDATE", "ALTER"], correctAnswer: 2 },
      { id: "sq10", text: "Quelle commande supprime des lignes d'une table ?", options: ["REMOVE", "DELETE", "DROP", "CLEAR"], correctAnswer: 1 },
      { id: "sq11", text: "Quelle fonction calcule la somme d'une colonne numérique ?", options: ["TOTAL()", "SUM()", "ADD()", "COUNT()"], correctAnswer: 1 },
      { id: "sq12", text: "Quelle fonction calcule la moyenne d'une colonne ?", options: ["MEAN()", "AVG()", "AVERAGE()", "MEDIAN()"], correctAnswer: 1 },
      { id: "sq13", text: "Quelle clause regroupe les résultats ?", options: ["ORDER BY", "GROUP BY", "HAVING", "PARTITION BY"], correctAnswer: 1 },
      { id: "sq14", text: "Quelle clause filtre les groupes après agrégation ?", options: ["WHERE", "HAVING", "GROUP BY", "FILTER"], correctAnswer: 1 },
      { id: "sq15", text: "Quelle fonction renvoie la valeur maximale ?", options: ["MAX()", "TOP()", "HIGH()", "UPPER()"], correctAnswer: 0 },
      { id: "sq16", text: "Quelle fonction renvoie la valeur minimale ?", options: ["LOW()", "MIN()", "LEAST()", "SMALL()"], correctAnswer: 1 },
      { id: "sq17", text: "Requête pour compter le nombre de clients par pays ?", options: ["SELECT country, COUNT() FROM clients;", "SELECT COUNT() FROM clients GROUP country;", "SELECT country, COUNT(*) FROM clients GROUP BY country;", "SELECT COUNT(country) FROM clients;"], correctAnswer: 2 },
      { id: "sq18", text: "Quelle clause limite le nombre de résultats (MySQL/PostgreSQL) ?", options: ["TOP", "LIMIT", "FIRST", "FETCH ONLY"], correctAnswer: 1 },
      { id: "sq19", text: "Équivalent de LIMIT dans SQL Server ?", options: ["FIRST", "FETCH", "TOP", "RANGE"], correctAnswer: 2 },
      { id: "sq20", text: "Quelle fonction remplace les valeurs NULL ?", options: ["IFNULL() / COALESCE()", "REPLACE()", "NULLVALUE()", "ISNULLONLY()"], correctAnswer: 0 },
      { id: "sq21", text: "Jointure retournant uniquement les lignes correspondantes ?", options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN"], correctAnswer: 2 },
      { id: "sq22", text: "Jointure retournant toutes les lignes de gauche + correspondances ?", options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"], correctAnswer: 1 },
      { id: "sq23", text: "Jointure retournant toutes les combinaisons possibles ?", options: ["INNER JOIN", "CROSS JOIN", "FULL JOIN", "SELF JOIN"], correctAnswer: 1 },
      { id: "sq24", text: "Jointure permettant de joindre une table avec elle-même ?", options: ["SELF JOIN", "AUTO JOIN", "SAME JOIN", "REFLEXIVE JOIN"], correctAnswer: 0 },
      { id: "sq25", text: "Jointure retournant toutes les lignes des deux tables même sans correspondance ?", options: ["INNER JOIN", "LEFT JOIN", "FULL OUTER JOIN", "CROSS JOIN"], correctAnswer: 2 },
      { id: "sq26", text: "Quelle clause définit la condition de jointure ?", options: ["WHERE uniquement", "ON", "USING uniquement", "LINK"], correctAnswer: 1 },
      { id: "sq27", text: "Requête correcte pour joindre orders et customers via customer_id ?", options: ["SELECT * FROM orders JOIN customers;", "SELECT * FROM orders INNER JOIN customers ON orders.customer_id = customers.customer_id;", "SELECT * FROM orders LINK customers;", "SELECT * FROM orders WITH customers;"], correctAnswer: 1 },
      { id: "sq28", text: "Que se passe-t-il si aucune condition de jointure n'est spécifiée ?", options: ["Erreur", "INNER JOIN par défaut", "CROSS JOIN", "LEFT JOIN"], correctAnswer: 2 },
      { id: "sq29", text: "Jointure utile pour identifier les enregistrements sans correspondance ?", options: ["LEFT JOIN avec condition IS NULL", "INNER JOIN", "CROSS JOIN", "SELF JOIN"], correctAnswer: 0 },
      { id: "sq30", text: "Clause USING est utilisée quand :", options: ["Les colonnes ont des noms différents", "Les colonnes ont le même nom", "Il n'y a pas de clé", "On utilise trois tables"], correctAnswer: 1 },
      { id: "sq31", text: "Qu'est-ce qu'une sous-requête (subquery) ?", options: ["Une requête exécutée après la principale", "Une requête imbriquée dans une autre requête", "Une requête de suppression", "Une requête de jointure"], correctAnswer: 1 },
      { id: "sq32", text: "Quelle clause permet de créer une vue ?", options: ["CREATE TABLE", "CREATE VIEW", "CREATE INDEX", "CREATE MODEL"], correctAnswer: 1 },
      { id: "sq33", text: "Quelle instruction supprime définitivement une table ?", options: ["DELETE TABLE", "REMOVE TABLE", "DROP TABLE", "CLEAR TABLE"], correctAnswer: 2 },
      { id: "sq34", text: "Quelle instruction modifie la structure d'une table ?", options: ["UPDATE TABLE", "ALTER TABLE", "MODIFY TABLE", "CHANGE TABLE"], correctAnswer: 1 },
      { id: "sq35", text: "Différence entre DELETE et TRUNCATE ?", options: ["Aucune différence", "TRUNCATE peut être annulé", "DELETE ligne/ligne, TRUNCATE supprime tout rapidement", "DELETE supprime la table"], correctAnswer: 2 },
      { id: "sq36", text: "Contrainte garantissant l'unicité des valeurs dans une colonne ?", options: ["NOT NULL", "UNIQUE", "CHECK", "DEFAULT"], correctAnswer: 1 },
      { id: "sq37", text: "Contrainte assurant l'intégrité référentielle entre deux tables ?", options: ["PRIMARY KEY", "FOREIGN KEY", "UNIQUE", "CHECK"], correctAnswer: 1 },
      { id: "sq38", text: "Fonction de fenêtre attribuant un rang sans trous en cas d'égalité ?", options: ["RANK()", "DENSE_RANK()", "ROW_NUMBER()", "ORDER_RANK()"], correctAnswer: 1 },
      { id: "sq39", text: "Clause utilisée avec les fonctions de fenêtre pour définir des partitions ?", options: ["GROUP BY", "PARTITION BY", "ORDER BY", "SEGMENT BY"], correctAnswer: 1 },
      { id: "sq40", text: "Requête pour trouver le 2ème salaire le plus élevé ?", options: ["SELECT MAX(salary) FROM employees;", "SELECT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;", "SELECT SECOND(salary) FROM employees;", "SELECT TOP 2 salary FROM employees;"], correctAnswer: 1 }
    ]
  },
  {
    id: "etl",
    name: "ETL",
    description: "Pipelines & Data Engineering",
    color: "#ff9800",
    questions: [
      { id: "et1", text: "Que signifie l'acronyme ETL ?", options: ["Extract, Transfer, Load", "Extract, Transform, Load", "Evaluate, Transform, Load", "Extract, Test, Load"], correctAnswer: 1 },
      { id: "et2", text: "Quelle est la première étape d'un processus ETL ?", options: ["Transformation", "Chargement", "Extraction", "Analyse"], correctAnswer: 2 },
      { id: "et3", text: "Quel est l'objectif principal du processus ETL ?", options: ["Créer des interfaces graphiques", "Déplacer et préparer les données pour l'analyse", "Développer des applications web", "Sauvegarder les fichiers système"], correctAnswer: 1 },
      { id: "et4", text: "Dans quelle étape les données sont-elles nettoyées et formatées ?", options: ["Extraction", "Transformation", "Chargement", "Archivage"], correctAnswer: 1 },
      { id: "et5", text: "Destination la plus courante après un processus ETL ?", options: ["Système d'exploitation", "Entrepôt de données (Data Warehouse)", "Navigateur web", "Application mobile"], correctAnswer: 1 },
      { id: "et6", text: "Lequel est une source de données structurées ?", options: ["Images", "Vidéos", "Base de données relationnelle", "Fichiers audio"], correctAnswer: 2 },
      { id: "et7", text: "Quel format est généralement considéré comme semi structuré ?", options: ["CSV", "JSON", "Table SQL", "Excel"], correctAnswer: 1 },
      { id: "et8", text: "Quelle étape récupère les données depuis différentes sources ?", options: ["Transformation", "Extraction", "Chargement", "Visualisation"], correctAnswer: 1 },
      { id: "et9", text: "Quelle méthode charge uniquement les nouvelles données ?", options: ["Full Load", "Incremental Load", "Batch Processing", "Data Mining"], correctAnswer: 1 },
      { id: "et10", text: "Avantage principal du chargement incrémental ?", options: ["Augmente la redondance", "Réduit le temps de traitement", "Supprime toutes les données", "Nécessite plus de stockage"], correctAnswer: 1 },
      { id: "et11", text: "Quelle opération supprime les doublons ?", options: ["Aggregation", "Deduplication", "Normalization", "Encoding"], correctAnswer: 1 },
      { id: "et12", text: "Quelle transformation convertit des données textuelles en format standard ?", options: ["Parsing", "Indexing", "Compression", "Partitioning"], correctAnswer: 0 },
      { id: "et13", text: "Quelle opération combine plusieurs sources de données ?", options: ["Filtering", "Joining", "Sorting", "Encoding"], correctAnswer: 1 },
      { id: "et14", text: "Quelle transformation résume les données ?", options: ["Aggregation", "Encryption", "Tokenization", "Replication"], correctAnswer: 0 },
      { id: "et15", text: "Quelle technique garantit la qualité des données ?", options: ["Data Validation", "Data Compression", "Data Streaming", "Data Encryption"], correctAnswer: 0 },
      { id: "et16", text: "Stratégie consistant à remplacer entièrement les données existantes ?", options: ["Incremental Load", "Full Load", "Streaming Load", "Partial Load"], correctAnswer: 1 },
      { id: "et17", text: "Mode d'exécution ETL à intervalles réguliers ?", options: ["Real-time Processing", "Batch Processing", "Parallel Processing", "Distributed Processing"], correctAnswer: 1 },
      { id: "et18", text: "Avantage principal du traitement en temps réel ?", options: ["Coût réduit", "Latence minimale", "Moins de complexité", "Moins de stockage"], correctAnswer: 1 },
      { id: "et19", text: "Technique améliorant les performances lors du chargement ?", options: ["Indexation", "Normalisation excessive", "Suppression des métadonnées", "Compression manuelle"], correctAnswer: 0 },
      { id: "et20", text: "Quel composant stocke les données pour l'analyse décisionnelle ?", options: ["Data Warehouse", "Cache", "API", "Firewall"], correctAnswer: 0 },
      { id: "et21", text: "Technique améliorant la performance des requêtes analytiques ?", options: ["Partitionnement", "Duplication aléatoire", "Suppression des index", "Encodage manuel"], correctAnswer: 0 },
      { id: "et22", text: "La transformation prend trop de temps : que faire ?", options: ["Simplifier/optimiser la logique de transformation", "Augmenter la bande passante", "Mettre à niveau le stockage", "Reprogrammer les ETL"], correctAnswer: 0 },
      { id: "et23", text: "Pipeline dégradé : comment diagnostiquer la phase de transformation ?", options: ["Augmenter la puissance de calcul", "Profiler les opérations de transformation", "Redéfinir les opérations", "Supprimer les anciens enregistrements"], correctAnswer: 1 },
      { id: "et24", text: "Meilleure solution pour récupération après échec d'un pipeline ETL ?", options: ["Mettre à jour régulièrement le logiciel", "Implémenter un mécanisme de checkpoint", "Utiliser du matériel haute perf.", "Utiliser plus de ressources de calcul"], correctAnswer: 1 },
      { id: "et25", text: "Outil couramment utilisé pour l'orchestration des pipelines ?", options: ["Apache Airflow", "NumPy", "Matplotlib", "Flask"], correctAnswer: 0 },
      { id: "et26", text: "Framework pour le traitement distribué des données ?", options: ["Apache Spark", "Git", "Selenium", "Django"], correctAnswer: 0 },
      { id: "et27", text: "Quel service cloud propose des solutions ETL entièrement gérées ?", options: ["AWS Glue", "GitHub", "Docker Hub", "Jupyter Notebook"], correctAnswer: 0 },
      { id: "et28", text: "Outil principalement utilisé pour l'intégration de données en entreprise ?", options: ["Talend", "TensorFlow", "OpenCV", "Seaborn"], correctAnswer: 0 },
      { id: "et29", text: "Rôle principal d'Apache Kafka dans un pipeline ETL ?", options: ["Stocker les données", "Visualiser les données", "Gérer le streaming de données", "Nettoyer les données"], correctAnswer: 2 },
      { id: "et30", text: "Alternative moderne à l'ETL traditionnel ?", options: ["ELT", "FTP", "SQL", "OLTP"], correctAnswer: 0 }
    ]
  }
];
