# Markdown Task Manager

[English](../../README.md) · [简体中文](README.zh.md) · [Español](README.es.md) · **Deutsch** · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Русский](README.ru.md)

Ein Aufgabenmanager für [Obsidian](https://obsidian.md), der mit deinen vorhandenen Kontrollkästchen arbeitet. Er sammelt jedes `- [ ]` deines Vaults in Listen und einem Kalender und zeigt dir, wenn du mehr geplant hast, als in einen Tag passt.

Alles steht in der Zeile der Aufgabe selbst. Es gibt keine Datenbank und keine eigene Notiz pro Aufgabe. Die Syntax von [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) und Dataview bleibt gültig.

[Anleitung (Englisch)](../user-guide.md) · [Änderungen (Englisch)](../../CHANGELOG.md)

![](../images/today.png)

## Planung, die merkt, wenn ein Tag zu voll ist

- **Tagesauslastung**: Gib Aufgaben eine Schätzung (`~30m` beim Hinzufügen) oder einen Zeitblock. Heute, Demnächst und der Kalender zeigen die geplanten Stunden jedes Tages und färben sie rot, wenn sie deine Tageskapazität übersteigen. Überfälliges zählt zu heute.
- **Zähler für Verschiebungen**: Wird eine heute fällige oder überfällige Aufgabe auf einen späteren Tag verschoben, zählt das Plugin mit. Nach drei Malen erscheint sie in der Liste **Festgefahren**.
- **Meinen Tag planen**: Geh überfällige, heutige und undatierte Aufgaben aus dem Eingang Karte für Karte durch. Die Tasten `1`–`7` entscheiden. Bei festgefahrenen Aufgaben fragt es nach dem kleinsten ersten Schritt.

![](../images/plan-day.png)

## Funktionen

- Listen: Start, Eingang, Heute, Demnächst, Festgefahren, Projekte, angeheftete Tags und ein Tag-Baum
- Kalender für Monat, Woche und Tag, mit Maus und Tastatur
- Details: Daten, Uhrzeit, Schätzung, Wiederholung, Tags, Beschreibung, Unteraufgaben und Kommentare
- Jede Notiz kann ein Projekt sein, mit eigenem Symbol und eigener Farbe
- Aktuelle Listen in einer Notiz mit dem Block `task-manager`
- Eigene Status und Bearbeitung mehrerer Aufgaben
- 10 Sprachen, helles und dunkles Design

![](../images/calendar-week.png)

## Installation

Benötigt Obsidian 1.8.7 oder neuer.

- **BRAT:** Führe **BRAT: Add a beta plugin for testing** aus und gib `187k/obsidian-md-task-manager` ein.
- **Von Hand:** Lade `main.js`, `manifest.json` und `styles.css` aus der [neuesten Version](https://github.com/187k/obsidian-md-task-manager/releases/latest) nach `<Vault>/.obsidian/plugins/md-task-manager/`, lade Obsidian neu und aktiviere das Plugin.

## Erste Schritte

1. Führe den Befehl **Aufgabenmanager öffnen** aus.
2. Wähle in den Einstellungen die Eingangsnotiz und die Projektordner.
3. Stelle die **Tageskapazität** ein: die Stunden, die du wirklich für Aufgaben hast.
4. Führe **Meinen Tag planen** aus.

## Datenschutz

Das Plugin arbeitet offline: keine Netzwerkanfragen, keine Telemetrie, kein Konto, Zugriff nur auf deinen Vault. Beim Verschieben einer Aufgabe wird das Feld `[postponed:: n]` in ihrer Zeile aktualisiert; das lässt sich in den Einstellungen abschalten.

## Lizenz

[MIT](../../LICENSE)
