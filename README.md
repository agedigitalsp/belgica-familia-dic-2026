# Bélgica en familia · 3–6 dic 2026

Web estática (HTML, CSS y JS, sin dependencias) para votar monumentos, rutas a pie, planes y cenas del viaje a Bruselas, Brujas y Gante.

- Cada persona escribe su nombre, vota y pulsa «Enviar mis votos». El voto se guarda en un almacén de texto gratuito (textdb.dev, sin cuentas). Un voto por nombre; si se repite el nombre, se sobrescribe.
- Plan B siempre disponible: «Copiar» o enviar por WhatsApp (enlace `wa.me` sin número). Los votos también se guardan en el móvil (localStorage).
- `admin.html`: panel con resultados, votantes y comentarios. Está abierto, sin contraseña (decisión de Santiago).
- `plan.html`: planning de solo lectura (de momento «Aún no generado»).
- Contenido en `data.js`; lo no verificado está marcado «por confirmar».

## Transparencia sobre la seguridad (importante)

Esto es un proyecto familiar de baja criticidad, sin servidor propio.

- **No hay ninguna contraseña**: `admin.html` está abierto y muestra los votos, nombres y comentarios a quien abra el enlace.
- La URL del almacén es pública (está en `config.js`). **Quien la conozca puede leer, escribir o borrar los votos.** No está enlazada desde ninguna página y lleva una clave aleatoria larga, pero no es seguridad real. El panel no está enlazado desde la web de votación, pero tampoco está protegido.
- No guardes datos sensibles: solo nombres de pila, votos y comentarios cortos.
- textdb.dev es un servicio gratuito sin garantía de persistencia; conviene exportar los resultados (botón «Descargar datos» del panel).
