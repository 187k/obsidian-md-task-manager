# Markdown Task Manager

[English](../../README.md) · [简体中文](README.zh.md) · **Español** · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Русский](README.ru.md)

Un gestor de tareas para [Obsidian](https://obsidian.md) que funciona con las casillas que ya tienes. Reúne cada `- [ ]` de tu bóveda en listas y un calendario, y te avisa cuando has planificado más de lo que cabe en un día.

Todo se guarda en la propia línea de la tarea. No hay base de datos ni una nota por tarea, y la sintaxis de [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) y Dataview sigue siendo válida.

[Guía de uso (en inglés)](../user-guide.md) · [Cambios (en inglés)](../../CHANGELOG.md)

![](../images/today.png)

## Una planificación que nota cuándo el día está demasiado lleno

- **Carga del día**: Da a las tareas una estimación (`~30m` al añadirlas) o un bloque de tiempo. Hoy, Próximas y el calendario muestran las horas planificadas de cada día y las marcan en rojo si superan tu capacidad diaria. Lo atrasado cuenta para hoy.
- **Contador de aplazamientos**: Cuando una tarea de hoy o atrasada pasa a un día posterior, el complemento lo cuenta. Tras tres veces aparece en la lista **Estancadas**.
- **Planificar mi día**: Repasa tarjeta a tarjeta las tareas atrasadas, las de hoy y las de la bandeja sin fecha. Las teclas `1`–`7` deciden. En las estancadas pregunta por el primer paso más pequeño.

![](../images/plan-day.png)

## Funciones

- Listas: Inicio, Bandeja de entrada, Hoy, Próximas, Estancadas, proyectos, etiquetas fijadas y árbol de etiquetas
- Calendario de mes, semana y día, con arrastrar y soltar y teclado
- Panel de detalles: fechas, hora, estimación, repetición, etiquetas, descripción, subtareas y comentarios
- Cualquier nota puede ser un proyecto, con su icono y su color
- Listas vivas dentro de una nota con el bloque `task-manager`
- Estados propios y edición en grupo
- 10 idiomas, temas claro y oscuro

![](../images/calendar-week.png)

## Instalación

Requiere Obsidian 1.8.7 o posterior.

- **BRAT:** ejecuta **BRAT: Add a beta plugin for testing** e introduce `187k/obsidian-md-task-manager`.
- **A mano:** descarga `main.js`, `manifest.json` y `styles.css` de la [última versión](https://github.com/187k/obsidian-md-task-manager/releases/latest) en `<bóveda>/.obsidian/plugins/md-task-manager/`, recarga Obsidian y activa el complemento.

## Primeros pasos

1. Ejecuta el comando **Abrir el gestor de tareas**.
2. En los ajustes, elige la nota de la bandeja de entrada y las carpetas de proyectos.
3. Indica tu **Capacidad diaria**: las horas que de verdad puedes dedicar a tareas.
4. Ejecuta **Planificar mi día**.

## Privacidad

Funciona sin conexión: sin peticiones de red, telemetría ni cuentas, y solo accede a tu bóveda. Al aplazar una tarea se actualiza el campo `[postponed:: n]` de su línea; puedes desactivarlo en los ajustes.

## Licencia

[MIT](../../LICENSE)
