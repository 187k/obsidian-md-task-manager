# Markdown Task Manager

[English](../../README.md) · [简体中文](README.zh.md) · [Español](README.es.md) · [Deutsch](README.de.md) · **Français** · [Português (Brasil)](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Русский](README.ru.md)

Un gestionnaire de tâches pour [Obsidian](https://obsidian.md) qui utilise les cases à cocher que vous avez déjà. Il réunit chaque `- [ ]` de votre coffre dans des listes et un calendrier, et vous prévient quand vous avez prévu plus que ce qui tient dans une journée.

Tout est enregistré dans la ligne de la tâche. Il n’y a ni base de données ni note par tâche, et la syntaxe de [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) et de Dataview reste valable.

[Guide (en anglais)](../user-guide.md) · [Nouveautés (en anglais)](../../CHANGELOG.md)

![](../images/today.png)

## Une planification qui remarque les journées trop pleines

- **Charge du jour** : Donnez aux tâches une estimation (`~30m` à l’ajout) ou un créneau. Aujourd’hui, À venir et le calendrier affichent les heures prévues de chaque jour, en rouge si elles dépassent votre capacité quotidienne. Les tâches en retard comptent pour aujourd’hui.
- **Compteur de reports** : Quand une tâche du jour ou en retard est déplacée à un jour ultérieur, le module le compte. Après trois fois, elle apparaît dans la liste **Bloquées**.
- **Planifier ma journée** : Passez en revue, carte par carte, les tâches en retard, celles du jour et celles sans date de la boîte de réception. Les touches `1`–`7` décident. Pour les tâches bloquées, il demande le plus petit premier pas.

![](../images/plan-day.png)

## Fonctions

- Listes : Accueil, Boîte de réception, Aujourd’hui, À venir, Bloquées, projets, tags épinglés et arborescence de tags
- Calendrier par mois, semaine et jour, à la souris ou au clavier
- Détails : dates, heure, estimation, répétition, tags, description, sous-tâches et commentaires
- Toute note peut devenir un projet, avec son icône et sa couleur
- Listes à jour dans une note avec le bloc `task-manager`
- Statuts personnalisés et modification groupée
- 10 langues, thèmes clair et sombre

![](../images/calendar-week.png)

## Installation

Nécessite Obsidian 1.8.7 ou plus récent.

- **BRAT :** lancez **BRAT: Add a beta plugin for testing** et saisissez `187k/obsidian-md-task-manager`.
- **À la main :** téléchargez `main.js`, `manifest.json` et `styles.css` depuis la [dernière version](https://github.com/187k/obsidian-md-task-manager/releases/latest) dans `<coffre>/.obsidian/plugins/md-task-manager/`, rechargez Obsidian et activez le module.

## Premiers pas

1. Lancez la commande **Ouvrir le gestionnaire de tâches**.
2. Dans les paramètres, choisissez la note de la boîte de réception et les dossiers de projets.
3. Réglez la **Capacité quotidienne** : les heures que vous pouvez vraiment consacrer aux tâches.
4. Lancez **Planifier ma journée**.

## Confidentialité

Le module fonctionne hors ligne : aucune requête réseau, aucune télémétrie, aucun compte, et il n’accède qu’à votre coffre. Reporter une tâche met à jour le champ `[postponed:: n]` de sa ligne ; vous pouvez désactiver cela dans les paramètres.

## Licence

[MIT](../../LICENSE)
