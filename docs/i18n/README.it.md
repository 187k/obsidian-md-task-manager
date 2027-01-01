# Markdown Task Manager

[English](../../README.md) · [简体中文](README.zh.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Italiano** · [Русский](README.ru.md)

Un gestore di attività per [Obsidian](https://obsidian.md) che usa le caselle che hai già. Raccoglie ogni `- [ ]` del tuo vault in elenchi e in un calendario, e ti avvisa quando hai pianificato più di quanto entra in una giornata.

Tutto resta nella riga dell’attività. Non ci sono database né una nota per ogni attività, e la sintassi di [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) e Dataview rimane valida.

[Guida (in inglese)](../user-guide.md) · [Novità (in inglese)](../../CHANGELOG.md)

![](../images/today.png)

## Una pianificazione che si accorge delle giornate troppo piene

- **Carico della giornata**: Dai alle attività una stima (`~30m` quando le aggiungi) o una fascia oraria. Oggi, Prossime e il calendario mostrano le ore pianificate di ogni giorno, in rosso se superano la capacità giornaliera. Ciò che è in ritardo conta per oggi.
- **Contatore dei rinvii**: Quando un’attività di oggi o in ritardo passa a un giorno successivo, il plugin lo conta. Dopo tre volte compare nell’elenco **Bloccate**.
- **Pianifica la giornata**: Esamina una scheda alla volta le attività in ritardo, di oggi e in arrivo senza data. I tasti `1`–`7` decidono. Per quelle bloccate chiede il primo passo più piccolo.

![](../images/plan-day.png)

## Funzioni

- Elenchi: Home, In arrivo, Oggi, Prossime, Bloccate, progetti, tag fissati e albero dei tag
- Calendario per mese, settimana e giorno, con mouse e tastiera
- Dettagli: date, ora, stima, ripetizione, tag, descrizione, sottoattività e commenti
- Qualsiasi nota può essere un progetto, con icona e colore propri
- Elenchi aggiornati dentro una nota con il blocco `task-manager`
- Stati personalizzati e modifica di gruppo
- 10 lingue, temi chiaro e scuro

![](../images/calendar-week.png)

## Installazione

Richiede Obsidian 1.8.7 o successivo.

- **BRAT:** esegui **BRAT: Add a beta plugin for testing** e inserisci `187k/obsidian-md-task-manager`.
- **A mano:** scarica `main.js`, `manifest.json` e `styles.css` dall’[ultima versione](https://github.com/187k/obsidian-md-task-manager/releases/latest) in `<vault>/.obsidian/plugins/md-task-manager/`, ricarica Obsidian e attiva il plugin.

## Per iniziare

1. Esegui il comando **Apri il gestore attività**.
2. Nelle impostazioni scegli la nota per le attività in arrivo e le cartelle dei progetti.
3. Imposta la **Capacità giornaliera**: le ore che puoi davvero dedicare alle attività.
4. Esegui **Pianifica la giornata**.

## Privacy

Il plugin lavora offline: nessuna richiesta di rete, telemetria o account, e accede solo al tuo vault. Rimandare un’attività aggiorna il campo `[postponed:: n]` nella sua riga; puoi disattivarlo nelle impostazioni.

## Licenza

[MIT](../../LICENSE)
