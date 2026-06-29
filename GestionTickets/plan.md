# GestionTickets — Gestión de Tickets de Servicio

SPA para gestionar solicitudes de servicio entre estamentos de la compañía
(asesorías, soporte técnico, capacitaciones, etc.) con flujo de visación
por encargado de gestión interna.

## Estructura

```
GestionTickets/
  plan.md
  index.html
  css/   reset.css · variables.css · layout.css · components.css · responsive.css
  js/    utils.js · store.js · models.js · charts.js
         dashboard.js  — Panel gerencia (cards + gráficos)
         tickets.js    — CRUD tickets con filtros
         gestion.js    — Visación: aprobar/rechazar + historial
         app.js        — Orquestación IIFE
```

## Modelo de datos

**Solicitante**: id (uuid), nombre, departamento (preset desde empleados-preset.md)
**Categoría**: id (uuid), nombre, color
**Ticket**: id (uuid), idSolicitante, idCategoria, titulo, descripcion, prioridad (baja/media/alta/crítica), areaDestino, estado (pendiente/aprobado/rechazado/en proceso/resuelto/cerrado), visador, comentarioVisacion, fechaCreacion (ISO), fechaCierre (ISO)

## Categorías (8)

Asesoría (#6366f1), Soporte Técnico (#e74c3c), Capacitación (#10b981),
Infraestructura (#f59e0b), Desarrollo (#8b5cf6), Logística (#14b8a6),
RRHH (#ec4899), Otros (#94a3b8)

## Flujo de visación

Solicitante crea ticket → `pendiente` → Encargado revisa en ✅ Gestión
→ Aprobar (pasa a `aprobado`) / Rechazar (pasa a `rechazado`)
→ `aprobado` puede pasar a `en proceso` → `resuelto` → `cerrado`

## Vistas (3 tabs)

- **📊 Dashboard**: Cards (total, pendientes visación, en proceso, resueltos mes) + dona por categoría + dona por estado + barras tendencia
- **🎫 Tickets**: Tabla con filtros (categoría, prioridad, estado, solicitante, área destino) + modal CRUD
- **✅ Gestión**: Tickets pendientes con botones Aprobar/Rechazar + comentario + historial de visados

## Presets

- 6 solicitantes desde empleados-preset.md
- 8 categorías predefinidas
- 10 tickets ejemplo con estados mixtos
- Áreas destino: TI, RRHH, Operaciones, Finanzas, Gerencia, Marketing
