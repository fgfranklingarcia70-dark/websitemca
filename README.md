# Equipo de Diáconos

Sistema de gestión del equipo de diáconos: registro, líderes de grupo, calendario de limpieza y disciplina, asistencia, ofrenda, directiva y actas. Los datos viven en tu Google Sheet.

## Roles

| Rol | Qué puede hacer | Cómo entra |
|---|---|---|
| Presidente | Todo, y además gestionar accesos, transferir la presidencia y crear el enlace de solo lectura | Clave personal |
| Directiva | Registrar y editar todo; no gestiona accesos | Clave personal |
| Solo lectura | Ver el calendario y su propio turno | Enlace compartido, sin clave |

Las reglas se aplican en el servidor (Apps Script), no solo en la pantalla. El enlace de solo lectura recibe nombres, grupos y líderes, sin teléfonos, ofrenda, actas, asistencia ni accesos.

## Instalación

1. **Hoja y script.** En tu Google Sheet: Extensiones > Apps Script. Pega `apps-script/Code.gs` y, como archivo aparte, `Semilla.gs` (los nombres reales; no se sube a GitHub).
2. **Configuración inicial.** Ejecuta la función `configurarInicial`. Lee tu clave en Ver > Registros de ejecución y guárdala. Crea las pestañas `Diaconos`, `Ofrenda`, `Directiva`, `Actas`, `Asistencia`, `Config` y `Accesos`. Después puedes borrar `Semilla.gs` del script.
3. **Publicar el API.** Implementar > Nueva implementación > Aplicación web. Ejecutar como: Yo. Acceso: Cualquier persona. Copia la URL que termina en `/exec`. Si cambias el código, implementa una **nueva versión**.
4. **Entrar.** Abre la app, pega la URL y tu clave. Queda guardada en ese dispositivo; el botón Salir la borra.
5. **Compartir.** Ajustes > Accesos y roles > Enlace de solo lectura > Copiar. Envíalo a los diáconos por WhatsApp.

## Cambio de presidente

Ajustes > Accesos y roles. Primero da acceso a la nueva persona (Dar acceso a alguien de la directiva) y entrégale su clave en privado. Luego pulsa **Hacer presidente** en su fila: ella pasa a presidente y tú a directiva. Si se pierde la clave del presidente, quien edita el script ejecuta `reiniciarPresidente`.

## Publicar en GitHub Pages

Sube el contenido de esta carpeta a un repositorio (con `.nojekyll`) y activa Settings > Pages > main / root. El enlace de solo lectura funciona cuando la página está publicada. Funciona también con doble clic en `index.html` o Live Server, pero ese enlace solo sirve en tu equipo.

## Asistencia

Ajustes no hace falta: está en el menú Asistencia. Registra reuniones **generales** (diáconos y colaboradores activos que están en el país) y de **directiva** (integrantes de la lista de Directiva). El porcentaje de cada persona cuenta solo las reuniones en las que se la esperaba, así que quien entra después no queda penalizado.

## Novedades de esta versión

- Esqueletos de carga, confirmaciones propias y ventanas centradas.
- Diáconos: filtros por grupo, tipo, estado, ubicación y sexo; el campo **Sexo** (Masculino o Femenino) se llena en la tabla con un toque o al editar. La hoja `Diaconos` agrega la columna `sexo` sola al primer uso del script nuevo.
- Ofrenda: gráfica con valores al pasar el cursor, comparación con el año anterior y frente al mes previo.
- Calendario: botón **Imprimir** (una página por mes, A4).
- Compartir: imagen del mes y mensaje de WhatsApp listo para copiar, con los equipos y sus líderes.

## Estructura (MVC)

| Capa | Carpeta | Contenido |
|---|---|---|
| Modelo | `js/models/` | `seed`, `schedule` (rotación y líderes), `schema`, `store` (estado, roles, sincronización), `asistencia` (porcentajes) |
| Vista | `js/views/` | `components`, `pages`, `diaconos`, `ofrenda`, `calendario`, `asistencia`, `access` (login, solo lectura, accesos), `image` |
| Controlador | `js/controllers/` | `actions`, `roles`, `extras`, `app` |
| Estilos y marca | `css/`, `assets/`, `DESIGN.md`, `PRODUCT.md` | Sistema de diseño y logo |
| Backend | `apps-script/Code.gs` | API con roles sobre el Sheet |

## Seguridad en breve

- Las claves de administradores se guardan como hash en la pestaña `Accesos`. No compartas el Sheet con permiso de edición a quien no sea de la directiva.
- Cada enlace o clave se puede invalidar: **Generar enlace nuevo** o **Nueva clave**.
- El repositorio no contiene nombres de personas.
