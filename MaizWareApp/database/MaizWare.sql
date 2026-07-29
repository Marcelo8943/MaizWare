/* ============================================================
   Base de datos: MaizWare
   Motor objetivo: Microsoft SQL Server
   Contexto: gestion de bienestar emocional, usuarios, bitacoras,
             ejercicios, chat IA y centros de ayuda.
   ============================================================ */

IF DB_ID(N'MaizWare') IS NULL
BEGIN
    CREATE DATABASE MaizWare;
END;
GO

USE MaizWare;
GO

/* ============================================================
   Limpieza opcional para re-ejecutar durante desarrollo
   ============================================================ */

IF OBJECT_ID(N'dbo.Appointments', N'U') IS NOT NULL DROP TABLE dbo.Appointments;
IF OBJECT_ID(N'dbo.HelpCenterServices', N'U') IS NOT NULL DROP TABLE dbo.HelpCenterServices;
IF OBJECT_ID(N'dbo.HelpCenters', N'U') IS NOT NULL DROP TABLE dbo.HelpCenters;
IF OBJECT_ID(N'dbo.AiMessages', N'U') IS NOT NULL DROP TABLE dbo.AiMessages;
IF OBJECT_ID(N'dbo.AiConversations', N'U') IS NOT NULL DROP TABLE dbo.AiConversations;
IF OBJECT_ID(N'dbo.ExerciseSessions', N'U') IS NOT NULL DROP TABLE dbo.ExerciseSessions;
IF OBJECT_ID(N'dbo.Exercises', N'U') IS NOT NULL DROP TABLE dbo.Exercises;
IF OBJECT_ID(N'dbo.ExerciseCategories', N'U') IS NOT NULL DROP TABLE dbo.ExerciseCategories;
IF OBJECT_ID(N'dbo.JournalEntries', N'U') IS NOT NULL DROP TABLE dbo.JournalEntries;
IF OBJECT_ID(N'dbo.MoodEntries', N'U') IS NOT NULL DROP TABLE dbo.MoodEntries;
IF OBJECT_ID(N'dbo.Emotions', N'U') IS NOT NULL DROP TABLE dbo.Emotions;
IF OBJECT_ID(N'dbo.UserRoles', N'U') IS NOT NULL DROP TABLE dbo.UserRoles;
IF OBJECT_ID(N'dbo.UserProfiles', N'U') IS NOT NULL DROP TABLE dbo.UserProfiles;
IF OBJECT_ID(N'dbo.Users', N'U') IS NOT NULL DROP TABLE dbo.Users;
IF OBJECT_ID(N'dbo.Roles', N'U') IS NOT NULL DROP TABLE dbo.Roles;
GO

/* ============================================================
   Seguridad y usuarios
   ============================================================ */

CREATE TABLE dbo.Roles (
    RoleId INT IDENTITY(1,1) NOT NULL,
    RoleName NVARCHAR(50) NOT NULL,
    Description NVARCHAR(200) NULL,
    CreatedAt DATETIME2(0) NOT NULL CONSTRAINT DF_Roles_CreatedAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_Roles PRIMARY KEY (RoleId),
    CONSTRAINT UQ_Roles_RoleName UNIQUE (RoleName)
);
GO

CREATE TABLE dbo.Users (
    UserId INT IDENTITY(1,1) NOT NULL,
    Email NVARCHAR(120) NOT NULL,
    PasswordHash NVARCHAR(255) NOT NULL,
    IsActive BIT NOT NULL CONSTRAINT DF_Users_IsActive DEFAULT 1,
    LastLoginAt DATETIME2(0) NULL,
    CreatedAt DATETIME2(0) NOT NULL CONSTRAINT DF_Users_CreatedAt DEFAULT SYSUTCDATETIME(),
    UpdatedAt DATETIME2(0) NULL,
    CONSTRAINT PK_Users PRIMARY KEY (UserId),
    CONSTRAINT UQ_Users_Email UNIQUE (Email),
    CONSTRAINT CK_Users_Email_NotEmpty CHECK (LEN(LTRIM(RTRIM(Email))) > 0)
);
GO

CREATE TABLE dbo.UserProfiles (
    UserProfileId INT IDENTITY(1,1) NOT NULL,
    UserId INT NOT NULL,
    FirstName NVARCHAR(80) NOT NULL,
    LastName NVARCHAR(80) NOT NULL,
    Phone NVARCHAR(25) NULL,
    BirthDate DATE NULL,
    Gender NVARCHAR(30) NULL,
    EmergencyContactName NVARCHAR(120) NULL,
    EmergencyContactPhone NVARCHAR(25) NULL,
    CreatedAt DATETIME2(0) NOT NULL CONSTRAINT DF_UserProfiles_CreatedAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_UserProfiles PRIMARY KEY (UserProfileId),
    CONSTRAINT UQ_UserProfiles_UserId UNIQUE (UserId),
    CONSTRAINT FK_UserProfiles_Users FOREIGN KEY (UserId)
        REFERENCES dbo.Users(UserId)
        ON DELETE CASCADE,
    CONSTRAINT CK_UserProfiles_FirstName_NotEmpty CHECK (LEN(LTRIM(RTRIM(FirstName))) > 0),
    CONSTRAINT CK_UserProfiles_LastName_NotEmpty CHECK (LEN(LTRIM(RTRIM(LastName))) > 0)
);
GO

CREATE TABLE dbo.UserRoles (
    UserId INT NOT NULL,
    RoleId INT NOT NULL,
    AssignedAt DATETIME2(0) NOT NULL CONSTRAINT DF_UserRoles_AssignedAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_UserRoles PRIMARY KEY (UserId, RoleId),
    CONSTRAINT FK_UserRoles_Users FOREIGN KEY (UserId)
        REFERENCES dbo.Users(UserId)
        ON DELETE CASCADE,
    CONSTRAINT FK_UserRoles_Roles FOREIGN KEY (RoleId)
        REFERENCES dbo.Roles(RoleId)
        ON DELETE CASCADE
);
GO

/* ============================================================
   Registro emocional y bitacora
   ============================================================ */

CREATE TABLE dbo.Emotions (
    EmotionId INT IDENTITY(1,1) NOT NULL,
    EmotionName NVARCHAR(50) NOT NULL,
    Emoji NVARCHAR(10) NULL,
    SortOrder INT NOT NULL CONSTRAINT DF_Emotions_SortOrder DEFAULT 0,
    IsActive BIT NOT NULL CONSTRAINT DF_Emotions_IsActive DEFAULT 1,
    CONSTRAINT PK_Emotions PRIMARY KEY (EmotionId),
    CONSTRAINT UQ_Emotions_EmotionName UNIQUE (EmotionName)
);
GO

CREATE TABLE dbo.MoodEntries (
    MoodEntryId INT IDENTITY(1,1) NOT NULL,
    UserId INT NOT NULL,
    EmotionId INT NOT NULL,
    Intensity TINYINT NOT NULL,
    Notes NVARCHAR(500) NULL,
    RegisteredAt DATETIME2(0) NOT NULL CONSTRAINT DF_MoodEntries_RegisteredAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_MoodEntries PRIMARY KEY (MoodEntryId),
    CONSTRAINT FK_MoodEntries_Users FOREIGN KEY (UserId)
        REFERENCES dbo.Users(UserId)
        ON DELETE CASCADE,
    CONSTRAINT FK_MoodEntries_Emotions FOREIGN KEY (EmotionId)
        REFERENCES dbo.Emotions(EmotionId),
    CONSTRAINT CK_MoodEntries_Intensity CHECK (Intensity BETWEEN 1 AND 10)
);
GO

CREATE TABLE dbo.JournalEntries (
    JournalEntryId INT IDENTITY(1,1) NOT NULL,
    UserId INT NOT NULL,
    MoodEntryId INT NULL,
    Title NVARCHAR(120) NOT NULL,
    Content NVARCHAR(MAX) NOT NULL,
    CreatedAt DATETIME2(0) NOT NULL CONSTRAINT DF_JournalEntries_CreatedAt DEFAULT SYSUTCDATETIME(),
    UpdatedAt DATETIME2(0) NULL,
    CONSTRAINT PK_JournalEntries PRIMARY KEY (JournalEntryId),
    CONSTRAINT FK_JournalEntries_Users FOREIGN KEY (UserId)
        REFERENCES dbo.Users(UserId)
        ON DELETE CASCADE,
    CONSTRAINT FK_JournalEntries_MoodEntries FOREIGN KEY (MoodEntryId)
        REFERENCES dbo.MoodEntries(MoodEntryId),
    CONSTRAINT CK_JournalEntries_Title_NotEmpty CHECK (LEN(LTRIM(RTRIM(Title))) > 0)
);
GO

/* ============================================================
   Ejercicios de bienestar
   ============================================================ */

CREATE TABLE dbo.ExerciseCategories (
    ExerciseCategoryId INT IDENTITY(1,1) NOT NULL,
    CategoryName NVARCHAR(80) NOT NULL,
    Description NVARCHAR(250) NULL,
    CONSTRAINT PK_ExerciseCategories PRIMARY KEY (ExerciseCategoryId),
    CONSTRAINT UQ_ExerciseCategories_CategoryName UNIQUE (CategoryName)
);
GO

CREATE TABLE dbo.Exercises (
    ExerciseId INT IDENTITY(1,1) NOT NULL,
    ExerciseCategoryId INT NOT NULL,
    Title NVARCHAR(120) NOT NULL,
    Description NVARCHAR(500) NOT NULL,
    DurationMinutes SMALLINT NOT NULL,
    DifficultyLevel NVARCHAR(20) NOT NULL,
    IsActive BIT NOT NULL CONSTRAINT DF_Exercises_IsActive DEFAULT 1,
    CreatedAt DATETIME2(0) NOT NULL CONSTRAINT DF_Exercises_CreatedAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_Exercises PRIMARY KEY (ExerciseId),
    CONSTRAINT FK_Exercises_ExerciseCategories FOREIGN KEY (ExerciseCategoryId)
        REFERENCES dbo.ExerciseCategories(ExerciseCategoryId),
    CONSTRAINT CK_Exercises_DurationMinutes CHECK (DurationMinutes > 0),
    CONSTRAINT CK_Exercises_DifficultyLevel CHECK (DifficultyLevel IN (N'Basico', N'Intermedio', N'Avanzado'))
);
GO

CREATE TABLE dbo.ExerciseSessions (
    ExerciseSessionId INT IDENTITY(1,1) NOT NULL,
    UserId INT NOT NULL,
    ExerciseId INT NOT NULL,
    StartedAt DATETIME2(0) NOT NULL CONSTRAINT DF_ExerciseSessions_StartedAt DEFAULT SYSUTCDATETIME(),
    CompletedAt DATETIME2(0) NULL,
    Feedback NVARCHAR(400) NULL,
    CONSTRAINT PK_ExerciseSessions PRIMARY KEY (ExerciseSessionId),
    CONSTRAINT FK_ExerciseSessions_Users FOREIGN KEY (UserId)
        REFERENCES dbo.Users(UserId)
        ON DELETE CASCADE,
    CONSTRAINT FK_ExerciseSessions_Exercises FOREIGN KEY (ExerciseId)
        REFERENCES dbo.Exercises(ExerciseId)
);
GO

/* ============================================================
   Chat con asistente IA
   ============================================================ */

CREATE TABLE dbo.AiConversations (
    AiConversationId INT IDENTITY(1,1) NOT NULL,
    UserId INT NOT NULL,
    Title NVARCHAR(120) NOT NULL,
    StartedAt DATETIME2(0) NOT NULL CONSTRAINT DF_AiConversations_StartedAt DEFAULT SYSUTCDATETIME(),
    ClosedAt DATETIME2(0) NULL,
    CONSTRAINT PK_AiConversations PRIMARY KEY (AiConversationId),
    CONSTRAINT FK_AiConversations_Users FOREIGN KEY (UserId)
        REFERENCES dbo.Users(UserId)
        ON DELETE CASCADE
);
GO

CREATE TABLE dbo.AiMessages (
    AiMessageId INT IDENTITY(1,1) NOT NULL,
    AiConversationId INT NOT NULL,
    SenderType NVARCHAR(20) NOT NULL,
    MessageText NVARCHAR(MAX) NOT NULL,
    SentAt DATETIME2(0) NOT NULL CONSTRAINT DF_AiMessages_SentAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_AiMessages PRIMARY KEY (AiMessageId),
    CONSTRAINT FK_AiMessages_AiConversations FOREIGN KEY (AiConversationId)
        REFERENCES dbo.AiConversations(AiConversationId)
        ON DELETE CASCADE,
    CONSTRAINT CK_AiMessages_SenderType CHECK (SenderType IN (N'Usuario', N'Asistente'))
);
GO

/* ============================================================
   Centros de ayuda y citas
   ============================================================ */

CREATE TABLE dbo.HelpCenters (
    HelpCenterId INT IDENTITY(1,1) NOT NULL,
    CenterName NVARCHAR(150) NOT NULL,
    Phone NVARCHAR(25) NULL,
    Email NVARCHAR(120) NULL,
    AddressLine NVARCHAR(200) NOT NULL,
    City NVARCHAR(80) NOT NULL,
    Latitude DECIMAL(9,6) NULL,
    Longitude DECIMAL(9,6) NULL,
    Rating DECIMAL(2,1) NULL,
    IsFeatured BIT NOT NULL CONSTRAINT DF_HelpCenters_IsFeatured DEFAULT 0,
    IsActive BIT NOT NULL CONSTRAINT DF_HelpCenters_IsActive DEFAULT 1,
    CreatedAt DATETIME2(0) NOT NULL CONSTRAINT DF_HelpCenters_CreatedAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_HelpCenters PRIMARY KEY (HelpCenterId),
    CONSTRAINT CK_HelpCenters_Rating CHECK (Rating IS NULL OR Rating BETWEEN 0 AND 5)
);
GO

CREATE TABLE dbo.HelpCenterServices (
    HelpCenterServiceId INT IDENTITY(1,1) NOT NULL,
    HelpCenterId INT NOT NULL,
    ServiceName NVARCHAR(100) NOT NULL,
    Description NVARCHAR(250) NULL,
    IsAvailable24Hours BIT NOT NULL CONSTRAINT DF_HelpCenterServices_IsAvailable24Hours DEFAULT 0,
    CONSTRAINT PK_HelpCenterServices PRIMARY KEY (HelpCenterServiceId),
    CONSTRAINT FK_HelpCenterServices_HelpCenters FOREIGN KEY (HelpCenterId)
        REFERENCES dbo.HelpCenters(HelpCenterId)
        ON DELETE CASCADE,
    CONSTRAINT UQ_HelpCenterServices_Center_Service UNIQUE (HelpCenterId, ServiceName)
);
GO

CREATE TABLE dbo.Appointments (
    AppointmentId INT IDENTITY(1,1) NOT NULL,
    UserId INT NOT NULL,
    HelpCenterId INT NOT NULL,
    AppointmentAt DATETIME2(0) NOT NULL,
    Status NVARCHAR(20) NOT NULL CONSTRAINT DF_Appointments_Status DEFAULT N'Pendiente',
    Reason NVARCHAR(300) NULL,
    CreatedAt DATETIME2(0) NOT NULL CONSTRAINT DF_Appointments_CreatedAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_Appointments PRIMARY KEY (AppointmentId),
    CONSTRAINT FK_Appointments_Users FOREIGN KEY (UserId)
        REFERENCES dbo.Users(UserId)
        ON DELETE CASCADE,
    CONSTRAINT FK_Appointments_HelpCenters FOREIGN KEY (HelpCenterId)
        REFERENCES dbo.HelpCenters(HelpCenterId),
    CONSTRAINT CK_Appointments_Status CHECK (Status IN (N'Pendiente', N'Confirmada', N'Cancelada', N'Completada'))
);
GO

/* ============================================================
   Indices recomendados
   ============================================================ */

CREATE INDEX IX_MoodEntries_User_RegisteredAt ON dbo.MoodEntries(UserId, RegisteredAt DESC);
CREATE INDEX IX_JournalEntries_User_CreatedAt ON dbo.JournalEntries(UserId, CreatedAt DESC);
CREATE INDEX IX_ExerciseSessions_User_StartedAt ON dbo.ExerciseSessions(UserId, StartedAt DESC);
CREATE INDEX IX_AiMessages_Conversation_SentAt ON dbo.AiMessages(AiConversationId, SentAt);
CREATE INDEX IX_HelpCenters_City_IsActive ON dbo.HelpCenters(City, IsActive);
CREATE INDEX IX_Appointments_User_AppointmentAt ON dbo.Appointments(UserId, AppointmentAt DESC);
GO

/* ============================================================
   Seeders
   ============================================================ */

INSERT INTO dbo.Roles (RoleName, Description)
VALUES
    (N'Administrador', N'Gestiona usuarios, catalogos y centros de ayuda.'),
    (N'Usuario', N'Usuario final de la aplicacion movil.'),
    (N'Especialista', N'Profesional asociado a centros de apoyo.');
GO

INSERT INTO dbo.Users (Email, PasswordHash)
VALUES
    (N'sofia.garcia@email.com', N'$2a$12$seed.hash.sofia'),
    (N'admin@maizware.app', N'$2a$12$seed.hash.admin'),
    (N'dra.morales@maizware.app', N'$2a$12$seed.hash.especialista');
GO

INSERT INTO dbo.UserProfiles (
    UserId,
    FirstName,
    LastName,
    Phone,
    BirthDate,
    Gender,
    EmergencyContactName,
    EmergencyContactPhone
)
VALUES
    (1, N'Sofia', N'Garcia', N'+502 5555-0101', '2003-07-03', N'Femenino', N'Maria Garcia', N'+502 5555-0102'),
    (2, N'Admin', N'MaizWare', N'+502 5555-0201', NULL, NULL, NULL, NULL),
    (3, N'Elena', N'Morales', N'+502 5555-0301', '1987-04-21', N'Femenino', NULL, NULL);
GO

INSERT INTO dbo.UserRoles (UserId, RoleId)
VALUES
    (1, 2),
    (2, 1),
    (3, 3);
GO

INSERT INTO dbo.Emotions (EmotionName, Emoji, SortOrder)
VALUES
    (N'Feliz', N':)', 1),
    (N'Ansioso', N':o', 2),
    (N'Calmado', N':|', 3),
    (N'Triste', N':(', 4);
GO

INSERT INTO dbo.MoodEntries (UserId, EmotionId, Intensity, Notes, RegisteredAt)
VALUES
    (1, 1, 8, N'Me senti con energia despues de descansar.', DATEADD(DAY, -2, SYSUTCDATETIME())),
    (1, 2, 6, N'Un poco abrumada por tareas pendientes.', DATEADD(DAY, -1, SYSUTCDATETIME())),
    (1, 3, 7, N'La respiracion ayudo bastante.', SYSUTCDATETIME());
GO

INSERT INTO dbo.JournalEntries (UserId, MoodEntryId, Title, Content)
VALUES
    (1, 2, N'Dia con ansiedad', N'Hoy senti mucha presion, pero identifique que necesitaba pausar.'),
    (1, 3, N'Respiracion consciente', N'Hice un ejercicio corto de respiracion y me senti mas centrada.');
GO

INSERT INTO dbo.ExerciseCategories (CategoryName, Description)
VALUES
    (N'Respiracion', N'Ejercicios breves para regular ansiedad y estres.'),
    (N'Meditacion', N'Practicas guiadas de atencion plena.'),
    (N'Bitacora', N'Actividades de escritura emocional.');
GO

INSERT INTO dbo.Exercises (ExerciseCategoryId, Title, Description, DurationMinutes, DifficultyLevel)
VALUES
    (1, N'Respiracion de caja', N'Inhala en 4, manten en 4, exhala en 4 y repite.', 5, N'Basico'),
    (2, N'Escaneo corporal', N'Observa sensaciones del cuerpo con calma y sin juicio.', 8, N'Basico'),
    (3, N'Tres cosas buenas', N'Escribe tres cosas positivas que ocurrieron hoy.', 6, N'Basico');
GO

INSERT INTO dbo.ExerciseSessions (UserId, ExerciseId, StartedAt, CompletedAt, Feedback)
VALUES
    (1, 1, DATEADD(MINUTE, -10, SYSUTCDATETIME()), DATEADD(MINUTE, -5, SYSUTCDATETIME()), N'Me ayudo a respirar mejor.'),
    (1, 3, DATEADD(DAY, -1, SYSUTCDATETIME()), DATEADD(DAY, -1, DATEADD(MINUTE, 6, SYSUTCDATETIME())), N'Fue facil de completar.');
GO

INSERT INTO dbo.AiConversations (UserId, Title)
VALUES
    (1, N'Apoyo para ansiedad');
GO

INSERT INTO dbo.AiMessages (AiConversationId, SenderType, MessageText, SentAt)
VALUES
    (1, N'Usuario', N'Me siento un poco abrumado hoy', DATEADD(MINUTE, -5, SYSUTCDATETIME())),
    (1, N'Asistente', N'Te entiendo, respira hondo. Estoy aqui para apoyarte.', DATEADD(MINUTE, -4, SYSUTCDATETIME()));
GO

INSERT INTO dbo.HelpCenters (
    CenterName,
    Phone,
    Email,
    AddressLine,
    City,
    Latitude,
    Longitude,
    Rating,
    IsFeatured
)
VALUES
    (N'Clinica de Bienestar Integral', N'+502 2222-1010', N'contacto@bienestarintegral.gt', N'Zona 10, Ciudad de Guatemala', N'Guatemala', 14.589200, -90.515500, 4.9, 1),
    (N'Centro de Salud Mental San Jose', N'+502 2222-2020', N'info@sanjosemental.gt', N'Zona 1, Ciudad de Guatemala', N'Guatemala', 14.641100, -90.513300, 4.7, 0),
    (N'Centro de Apoyo Emocional Amanecer', N'+502 2222-3030', NULL, N'Zona 15, Ciudad de Guatemala', N'Guatemala', 14.600500, -90.487200, 4.6, 0);
GO

INSERT INTO dbo.HelpCenterServices (HelpCenterId, ServiceName, Description, IsAvailable24Hours)
VALUES
    (1, N'Psicologia y apoyo emocional', N'Atencion individual para ansiedad, estres y bienestar.', 0),
    (1, N'Orientacion familiar', N'Acompanamiento emocional para familias.', 0),
    (2, N'Atencion psicologica 24/7', N'Apoyo inmediato para crisis emocionales.', 1),
    (3, N'Terapia breve', N'Sesiones breves de orientacion y contencion.', 0);
GO

INSERT INTO dbo.Appointments (UserId, HelpCenterId, AppointmentAt, Status, Reason)
VALUES
    (1, 1, DATEADD(DAY, 3, SYSUTCDATETIME()), N'Pendiente', N'Primera cita de orientacion emocional.'),
    (1, 2, DATEADD(DAY, 7, SYSUTCDATETIME()), N'Confirmada', N'Seguimiento por ansiedad.');
GO

/* ============================================================
   Consultas rapidas de verificacion
   ============================================================ */

SELECT
    u.UserId,
    u.Email,
    p.FirstName,
    p.LastName,
    r.RoleName
FROM dbo.Users AS u
INNER JOIN dbo.UserProfiles AS p ON p.UserId = u.UserId
INNER JOIN dbo.UserRoles AS ur ON ur.UserId = u.UserId
INNER JOIN dbo.Roles AS r ON r.RoleId = ur.RoleId;

SELECT
    me.MoodEntryId,
    u.Email,
    e.EmotionName,
    me.Intensity,
    me.RegisteredAt
FROM dbo.MoodEntries AS me
INNER JOIN dbo.Users AS u ON u.UserId = me.UserId
INNER JOIN dbo.Emotions AS e ON e.EmotionId = me.EmotionId
ORDER BY me.RegisteredAt DESC;

SELECT
    hc.CenterName,
    hcs.ServiceName,
    hc.Rating,
    hc.IsFeatured
FROM dbo.HelpCenters AS hc
INNER JOIN dbo.HelpCenterServices AS hcs ON hcs.HelpCenterId = hc.HelpCenterId
ORDER BY hc.IsFeatured DESC, hc.Rating DESC;
GO
