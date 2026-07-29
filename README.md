# MaizWare

MaizWare es una aplicacion movil de bienestar emocional desarrollada para un contexto de Hackathon Nacional en Nicaragua. El proyecto integra una experiencia en React Native con Expo, una API REST en C# .NET y una base de datos relacional en SQL Server para registrar usuarios, estados de animo, progreso emocional, conversaciones con asistente IA, ejercicios y centros de ayuda.

## Proposito

La aplicacion busca acompanar a estudiantes, colaboradores o usuarios finales en el seguimiento de su bienestar emocional diario. Permite registrar estados de animo, visualizar progreso semanal, consultar centros de apoyo, acceder a ejercicios de relajacion y conversar con un asistente de bienestar.

## Tecnologias Utilizadas

### Frontend - Visual Studio Code

- React Native
- Expo
- Expo Router
- TypeScript
- React Hooks
- React Native Web
- Expo Vector Icons
- Expo Linear Gradient
- Plus Jakarta Sans
- Servicios HTTP centralizados con `fetch`
- Arquitectura modular por pantallas, componentes, constantes, contexto y servicios

### Backend - Microsoft Visual Studio

- C# con .NET 10
- ASP.NET Core Web API
- Entity Framework Core
- Controladores RESTful
- Inyeccion de dependencias
- CORS configurado para consumo desde Expo
- OpenAPI para visualizar endpoints
- Serializacion JSON con proteccion ante ciclos de referencia

### Base de Datos - SQL Server

- SQL Server Express
- SQL Server Management Studio
- Modelo relacional normalizado
- Llaves primarias y foraneas
- Relaciones entre usuarios, roles, emociones, registros, ejercicios, chat IA y centros de ayuda
- Seeders iniciales para datos base

## Arquitectura General

```text
MaizWareApp/
  app/
    login.tsx
    signup.tsx
    home.tsx
    chat.tsx
    help-centers.tsx
    ProgressScreen.tsx
    Profile.tsx
    RelaxationExercises.tsx

  src/
    components/
      features/
      ui/
    constants/
      Colors.ts
    context/
      AuthContext.tsx
      ThemeContext.tsx
    services/
      apiClient.ts
      authService.ts
      usersService.ts
      moodEntriesService.ts
      aiChatService.ts
      moodStats.ts

MaizWareAPI/
  Controllers/
    AuthController.cs
    UsersController.cs
    MoodEntriesController.cs
    AiChatController.cs
  Models/
    MaizWareContext.cs
    User.cs
    Role.cs
    Emotion.cs
    MoodEntry.cs
    AiConversation.cs
    AiMessage.cs
  DTOs/
    ApiDtos.cs
```

## Modulos Principales

- Autenticacion: registro e inicio de sesion con correo y contrasena.
- Usuarios y roles: gestion de perfiles, roles y estado activo.
- Estados de animo: registro diario con emocion, intensidad, notas y fecha real.
- Progreso emocional: graficas semanales y observaciones calculadas con datos reales.
- Chat IA: conversaciones y mensajes persistidos en base de datos.
- Centros de ayuda: estructura preparada para mapa/directorio de centros de apoyo.
- Ejercicios: interfaz de ejercicios de respiracion, mindfulness y relajacion.

## Diagrama de Base de Datos

![Diagrama de base de datos MaizWare](./MaizWareApp/docs/database-diagram.png)

## Modelo Relacional

Tablas principales:

- `Users`
- `UserProfiles`
- `Roles`
- `UserRoles`
- `Emotions`
- `MoodEntries`
- `JournalEntries`
- `AiConversations`
- `AiMessages`
- `ExerciseCategories`
- `Exercises`
- `ExerciseSessions`
- `HelpCenters`
- `HelpCenterServices`
- `Appointments`

Relaciones destacadas:

- Un usuario tiene un perfil.
- Un usuario puede tener varios roles mediante `UserRoles`.
- Un usuario puede registrar multiples estados de animo.
- Cada registro emocional pertenece a una emocion.
- Un usuario puede tener multiples conversaciones IA.
- Cada conversacion contiene multiples mensajes.
- Los centros de ayuda pueden ofrecer multiples servicios.
- Los usuarios pueden agendar citas con centros de ayuda.
- Los ejercicios pertenecen a categorias y pueden generar sesiones por usuario.

## Endpoints Principales

### Autenticacion

```http
POST /api/auth/login
POST /api/auth/register
```

### Usuarios

```http
GET    /api/users
GET    /api/users/{id}
POST   /api/users
PUT    /api/users/{id}
DELETE /api/users/{id}
GET    /api/users/roles
POST   /api/users/{id}/roles
```

### Estados de Animo

```http
GET    /api/moodentries/emotions
GET    /api/moodentries/user/{userId}
GET    /api/moodentries/{id}
POST   /api/moodentries
PUT    /api/moodentries/{id}
DELETE /api/moodentries/{id}
```

### Chat IA

```http
GET    /api/ai-chat/user/{userId}/conversations
GET    /api/ai-chat/conversations/{conversationId}
POST   /api/ai-chat/conversations
POST   /api/ai-chat/conversations/{conversationId}/messages
PUT    /api/ai-chat/conversations/{conversationId}/close
DELETE /api/ai-chat/conversations/{conversationId}
```

## Ejecucion del Proyecto

### 1. Base de Datos

Ejecutar el script SQL de inicializacion en SQL Server Management Studio sobre:

```text
Server: .\SQLEXPRESS
Database: MaizWare
```

### 2. Backend

Abrir `MaizWareAPI` en Microsoft Visual Studio y ejecutar el proyecto.

URLs locales:

```text
https://localhost:7127
http://localhost:5042
```

La cadena de conexion local usa autenticacion integrada de Windows:

```text
Server=.\SQLEXPRESS;Database=MaizWare;Trusted_Connection=True;TrustServerCertificate=True;
```

### 3. Frontend

Desde Visual Studio Code, ejecutar:

```bash
npm install
npx expo start -w
```

Para Android:

```bash
npx expo start --android
```

## Configuracion de API en Expo

El cliente HTTP centralizado esta en:

```text
MaizWareApp/src/services/apiClient.ts
```

Rutas configuradas:

```text
Web:     https://localhost:7127/api
Android: https://10.0.2.2:7127/api
```

## Usuario de Prueba

```text
Correo: sofia.garcia@email.com
Contrasena: MaizWare123!
```

Tambien se pueden crear usuarios nuevos desde la pantalla `Sign-up`.

## Calidad y Verificacion

Comandos utilizados para validar el proyecto:

```bash
npx tsc --noEmit
npm run lint
dotnet build
```

Estado actual:

- Frontend sin errores de TypeScript.
- Frontend sin errores de lint.
- Backend compila correctamente.
- API conectada a SQL Server.
- Login y registro conectados con la base de datos.
- Progreso emocional basado en registros reales.

## Nota Tecnica

El paquete transitivo `Microsoft.OpenApi 2.0.0` puede mostrar una advertencia `NU1903` durante la compilacion. El proyecto compila correctamente; se mantuvo la configuracion compatible con `Microsoft.AspNetCore.OpenApi` para no romper la generacion de endpoints OpenAPI.

## Equipo y Contexto

Proyecto preparado para presentacion de hackathon, priorizando:

- Experiencia movil limpia y profesional.
- Modularidad.
- Integracion real frontend-backend-base de datos.
- Escalabilidad para nuevas pantallas y entidades.
- Codigo mantenible y listo para versionamiento en Git.
