# Catalogue de produits : Angular 19 + Spring Boot

## Lancer

Prérequis : Node.js 18.19+, 20.11+ ou 22, JDK 17+, Maven.

1. Backend (port 8083) :

       cd catalogue-back
       mvn spring-boot:run

   Sans Java ni Maven, `node mock-api.js` fournit la même API pour tester le front.

2. Frontend (port 4200), dans un second terminal :

       cd catalogue-front
       npm install
       npm start

3. Ouvrir http://localhost:4200

## Objectifs et fichiers (front : `catalogue-front/src/app`)

| Objectif | Où regarder |
|---|---|
| Standalone | `app.config.ts`, `imports` de chaque composant |
| Bootstrap et icônes | `angular.json` (`styles`, `scripts`) |
| Routage | `app.routes.ts`, `app.component.html`, `components/navbar` |
| `@if`, `@for`, `@else`, `@empty` | `components/products/products.component.html` |
| Service et injection | `services/product.service.ts` |
| HttpClient et Observables | `provideHttpClient()` dans `app.config.ts`, `subscribe` dans les composants |
| CORS | `CorsConfig.java` du backend |

## API

| Méthode | URL | Effet |
|---|---|---|
| GET | `/api/products` | liste |
| GET | `/api/products/{id}` | détail |
| POST | `/api/products` | création |
| PUT | `/api/products/{id}` | modification |
| DELETE | `/api/products/{id}` | suppression |
