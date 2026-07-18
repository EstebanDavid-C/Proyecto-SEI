# Arquitectura de SEI

SEI inicia como un monolito modular. Esta estructura reduce la complejidad operativa para un solo usuario y mantiene límites claros para crecer sin reescribir la aplicación completa.

## Módulos previstos

- `dashboard`: resumen operativo y accesos rápidos.
- `clients`: expediente y ciclo de vida de clientes.
- `accounts`: movimientos y estados de cuenta.
- `tasks`: recordatorios, vencimientos y seguimiento.
- `help`: asistencia y documentación dentro del producto.
- `shared`: configuración e infraestructura transversal.

Cada módulo deberá separar sus capas web, aplicación, dominio e infraestructura cuando su tamaño lo justifique. Ningún módulo debe consultar directamente las tablas internas de otro.

## Decisiones iniciales

- Aplicación para un usuario administrador, con seguridad preparada para evolucionar.
- PostgreSQL como fuente de datos principal.
- Flyway como único mecanismo para modificar el esquema.
- Thymeleaf para renderizado del servidor y TypeScript para interacciones progresivas.
- Variables de entorno para credenciales y configuración sensible.
- Actuator limitado a salud e información básica.
