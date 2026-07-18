# Guía de contribución

## Commits

Los commits deben seguir Conventional Commits. El prefijo técnico se conserva en inglés y la descripción se escribe siempre en español, en presente y modo imperativo.

| Prefijo | Uso | Ejemplo |
| --- | --- | --- |
| `feat` | Nueva funcionalidad | `feat: agrega el registro de clientes` |
| `fix` | Corrección de un error | `fix: corrige el cálculo del saldo pendiente` |
| `docs` | Documentación | `docs: documenta la configuración local` |
| `style` | Formato sin cambios funcionales | `style: ajusta el formato de las plantillas` |
| `refactor` | Reorganización interna | `refactor: separa la validación de clientes` |
| `test` | Pruebas | `test: agrega pruebas del estado de cuenta` |
| `chore` | Mantenimiento y configuración | `chore: actualiza las dependencias del proyecto` |

Reglas adicionales:

- Mantener el asunto breve y específico.
- No terminar el asunto con punto.
- Separar cambios no relacionados en commits distintos.
- Explicar el motivo en el cuerpo cuando el cambio no sea evidente.
- No incluir secretos, archivos `.env` ni credenciales.

## Flujo de trabajo

Todo desarrollo se realiza en `ft-SEI`. Los cambios validados se integran en `develop` y las versiones estables llegan a `main`.
