# SEI

Sistema web para facilitar la gestión diaria de un contador: clientes, estados de cuenta, tareas y asistencia desde una interfaz centralizada.

## Base tecnológica

- Java 21 y Spring Boot 4.1
- Spring MVC, Thymeleaf y Spring Security
- Spring Data JPA, PostgreSQL y Flyway
- TypeScript, HTML y CSS
- Maven Wrapper y npm

## Requisitos

- JDK 21 o superior
- Docker Desktop para la base de datos local
- IntelliJ IDEA

No es necesario instalar Maven ni Node globalmente: el Maven Wrapper descarga una versión compatible y la construcción Maven prepara el frontend.

## Inicio local

1. Copia `.env.example` como `.env` y reemplaza las contraseñas de ejemplo.
2. Exporta las variables del archivo en tu entorno o configúralas en la ejecución de IntelliJ.
3. Inicia PostgreSQL:

   ```powershell
   docker compose up -d database
   ```

4. Construye y ejecuta la aplicación:

   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

5. Abre `http://localhost:8080`.

Para una prueba local rápida pueden usarse los valores predeterminados `admin` y `ChangeMe-Local-Only!`. Nunca deben utilizarse en un ambiente real.

## Verificación

```powershell
.\mvnw.cmd verify
```

El comando instala las dependencias frontend, valida TypeScript y ejecuta las pruebas Java.

## Ramas

- `main`: versiones estables.
- `develop`: integración de cambios.
- `ft-SEI`: rama única de desarrollo acordada para el proyecto.

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para la nomenclatura de commits.
