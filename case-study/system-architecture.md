# Sea Scroll system architecture

```mermaid
flowchart LR
  WebDesktop[Web desktop browser]
  WebMobile[Web mobile browser]
  Android[Android Capacitor app]
  iOS[iOS Capacitor app]
  React[Shared React and TypeScript client]
  API[Express API shared service]
  DB[(PostgreSQL / Neon shared service)]
  Firebase[Firebase Authentication and FCM]
  Stripe[Stripe web billing]
  RevenueCat[RevenueCat native billing]
  OpenAI[OpenAI-compatible AI integration]
  Gemini[Gemini API]
  HelloAO[HelloAO Bible content API]
  LocalBible[Local Ethiopian / Amharic Bible files]
  Store[Apple App Store / Google Play]

  WebDesktop --> React
  WebMobile --> React
  Android --> React
  iOS --> React
  React --> API
  React <--> Firebase
  API <--> DB
  API <--> Firebase
  API --> OpenAI
  API --> Gemini
  API --> HelloAO
  API --> LocalBible
  API <--> Stripe
  Android <--> RevenueCat
  iOS <--> RevenueCat
  RevenueCat --> API
  Firebase --> React
  API --> Firebase
  Android --> Store
  iOS --> Store
```

Plain English: browsers and both installed apps use one React client and call the same server. That server reads/writes the shared database, gets Bible text from a public API or local Amharic/Ethiopian files, and calls AI providers for selected study and notification tasks. Firebase handles the login flow shown in the UI and push delivery. PostgreSQL also contains a cookie-session table associated with Replit Auth integration code; whether that is an active fallback or legacy path needs confirmation. Web billing uses Stripe; native purchases use RevenueCat and the mobile stores. No direct model request is sent from the client.
