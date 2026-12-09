---
sidebar_label: FAQ
title: FAQ AI Short | Nutzung, Optimierung, kommerzielle Nutzung und Datenschutz
description: Ist AiShort kostenlos? Funktioniert es modellübergreifend? Darf man es kommerziell nutzen? Dieser Leitfaden beantwortet 14 häufige Fragen zu Nutzung, Optimierung, Stufen, kommerzieller Lizenz und Datenschutz.
---

# FAQ

## Ist AiShort ein KI-Prompt-Generator?

Nein. AiShort ist eine nach Szenarien **kuratierte und geordnete** Sammlung von Prompt-Vorlagen — kein Werkzeug, das mit einem LLM automatisch Prompts erzeugt. Jeder Prompt wird gefiltert und nach Tags klassifiziert und lässt sich mit einem Klick in jedes KI-Chat-Tool einfügen — ChatGPT / Claude / Gemini / DeepSeek usw. Wenn Sie ein Werkzeug suchen, das „aus einem Bedarf automatisch einen Prompt" erzeugt, sind PromptPerfect oder ChatGPT prompt generator eine andere Produktkategorie.

## Ist AiShort kostenpflichtig? Brauche ich einen API-Key?

Völlig kostenlos, **ohne API-Key und ohne Registrierung**. Browsen, Suchen und Kopieren von Prompts erfordern kein Konto.

Nach der Registrierung schalten Sie erweiterte Funktionen frei — Favoriten und Drag-and-drop-Sortierung, benutzerdefinierte Tags, Erstellen und Verwalten privater Prompts, Community-Teilen und Abstimmen, Kommentare, JSON-Datenexport, Stufensystem — weiterhin kostenlos. Der gesamte Code ist auf [GitHub](https://github.com/rockbenben/ChatGPT-Shortcut) open source.

Hinweis: AiShort stellt nur die Prompts bereit; **ob der Aufruf des KI-Modells selbst kostenpflichtig ist, hängt vom genutzten KI-Dienst ab** (z. B. ChatGPT kostenlos/bezahlt, API-Abrechnung).

## Wie viele Prompts sind enthalten? Welche Szenarien werden abgedeckt?

AiShort enthält **über 5 000 Prompts** in zwei Bibliotheken:

- **Kuratierte Bibliothek** — manuell gefiltert, in **25 Szenario-Tags** gegliedert, mit vollständigen Übersetzungen in 18 Sprachen. Abgedeckte Tags: Schreibhilfe, IT/Programmierung, Artikel/Bericht, SEO, Unternehmensfunktionen, Akademisch/Lehrer, Bildung/Schüler, Sprache/Übersetzung, Psychologie/Soziales, Denktraining, Produktivitätswerkzeuge, Terminal/Interpreter, Debatte/Rede, Rezension/Bewertung, Wissenswertes, Alltagswissen, Medizinische Gesundheit, Finanzberater, Musik & Kunst, Philosophie/Religion, Text/Wörter, Spiele, Professioneller Berater usw.
- **[Community-Bibliothek](./community)** — der weitaus größte Teil, laufend von Nutzern gefüllt, sortierbar nach Beliebtheit oder Neueste, mit Suche und Filtern; die Szenarien sind feiner und breiter als in der kuratierten Bibliothek.

Finden Sie in der kuratierten Bibliothek nichts Passendes, suchen Sie erneut in der Community-Bibliothek.

## Welche KI-Modelle werden unterstützt? Funktioniert ein Prompt modellübergreifend?

Die Prompts von AiShort sind universell: **jedes Szenario, in das sich ein Prompt eingeben lässt, ist geeignet** — nicht nur Chat-Seiten, sondern auch Programmier-Tools wie Cursor, API-Aufrufe, KI-Agenten usw. Hier die gängigen Chat-Modelle:

- International: ChatGPT, Gemini, Claude, Grok
- China: DeepSeek, Tongyi Qianwen, Ernie Bot, Doubao, Kimi, ChatGLM, iFLYTEK Spark, Tencent Yuanbao
- API-Plattformen: OpenRouter, SiliconFlow, Groq

Die vollständige Liste finden Sie unter [Erste Schritte → Gängige KI-Modelle](./getting-started#gängige-ki-modelle).

**Modellübergreifende Nutzung**: Text-Prompts sind grundsätzlich modellunabhängig — bei allgemeinen Aufgaben wie Schreiben, Übersetzen, Programmieren oder Fragen und Antworten liefert derselbe Prompt auf den führenden großen Sprachmodellen brauchbare Ergebnisse, und standardmäßig bindet sich kein AiShort-Prompt an ein bestimmtes Modell. Einzige Ausnahme sind Bild-Prompts (Midjourney / Stable Diffusion / DALL·E), die jeweils eine eigene Syntax erfordern.

## Warum sind die Prompts auf Englisch?

KI-Modelle verstehen Englisch genauer und liefern stabilere Ausgaben. Prompts auf Deutsch funktionieren ebenfalls, aber wiederholte Läufe mit demselben deutschen Prompt ergeben größere Unterschiede. Für wichtige Aufgaben ist Englisch empfehlenswert.

> 💡 Sie möchten eine Antwort auf Deutsch? Fügen Sie am Ende des Prompts den Satz `respond in German` hinzu.

## Muss ich den Prompt jedes Mal neu eingeben?

**API-Aufrufe**: Legen Sie den Prompt als `system prompt` fest; die folgenden Gespräche profitieren automatisch davon.

**Web-Version**: Solange Sie das Gespräch nicht wechseln, merkt sich ChatGPT den aktuellen Prompt. Wenn die Antworten abzudriften beginnen, hat es ihn „vergessen" — fügen Sie ihn einfach erneut ein.

**Tipp**: Speichern Sie häufig genutzte Gespräche als Browser-Lesezeichen oder legen Sie häufig genutzte Prompts in [Meine Sammlung](./my-collection) ab, um sie beim nächsten Mal direkt zu öffnen.

## Wie finde ich den passenden Prompt?

Gehen Sie vom gewünschten Ergebnis aus: Für einen Artikel nutzen Sie den Tag [`write`](/?tags=write) oder [`article`](/?tags=article); für Code [`code`](/?tags=code) oder [`interpreter`](/?tags=interpreter); für Übersetzungen [`language`](/?tags=language); für Rollenspiele [`games`](/?tags=games). Wenn Ihnen die Tags nichts sagen, suchen Sie direkt nach Stichwörtern oder klicken Sie auf „Mehr", um alle Tags zu sehen. Jede Karte zeigt die Beliebtheit (Anzahl der Kopien): häufig kopierte Prompts sind in der Regel qualitativ verlässlicher.

## Warum finde ich den gesuchten Prompt nicht?

Die Suche auf der Startseite umfasst die **kuratierte Prompt-Bibliothek**; nach der Anmeldung werden auch Ihre Favoriten und eigenen Prompts durchsucht. Findet die Startseite nichts, sucht AiShort automatisch zusätzlich in den [Community-Prompts](./community) und kennzeichnet die Ergebnisse aus der Community; Sie können auch direkt auf der Community-Seite suchen, wo die Suche **ohne Anmeldung** möglich ist.

Finden Sie in beiden Fällen nichts, versuchen Sie ein kürzeres Stichwort oder entfernen Sie die Tag-Filter — ausgewählte Tags beschränken die Suche auf diese Tags.

## Was tun, wenn die KI falsche Informationen ausgibt?

KI kann gelegentlich „halluzinieren" und plausibel wirkende, aber falsche Informationen liefern. So gehen Sie vor:

1. **Wichtige Informationen prüfen**: insbesondere Daten, Zitate und Code
2. **In mehreren Runden verbessern**: Lassen Sie die KI die Antwort erneut prüfen und optimieren
3. **Gegenprüfen**: Bestätigen Sie wichtige Schlussfolgerungen mit anderen Prompts oder Modellen

Ein passender Prompt verringert Halluzinationen der KI.

## Was tun, wenn das Ergebnis des Prompts nicht überzeugt?

Wechseln Sie nicht sofort den Prompt, sondern justieren Sie zuerst in diesen Richtungen:

1. **Variablen zuerst konkret ausfüllen** — ergänzen Sie die `[Platzhalter]` des Prompts über „Platzhalter ausfüllen" auf der Detailseite mit Stil, Länge, Fachgebiet, Leserprofil usw. und kopieren Sie dann den ausgefüllten Inhalt
2. **Die KI um Verbesserung bitten**: Auf eine unbefriedigende Antwort folgen Sie mit „bitte mach das X" oder „schreib es im Stil Y neu" — meist erreicht die KI das Ziel in ein bis zwei Iterationen; Sie können sie auch bitten, ihre eigene Antwort zu bewerten und zu verbessern
3. **Modelle vergleichen**: Probieren Sie denselben Prompt auf einem anderen Modell (Claude / ChatGPT / Gemini / DeepSeek usw.) — die Modelle haben je eigene Stärken, die Unterschiede können deutlich sein
4. **Community ausprobieren**: In den [Community-Prompts](./community) gibt es vielleicht eine besser passende Version — und teilen Sie gerne auch Ihre guten Prompts dort
5. **Feedback geben**: Problem oder Verbesserungsvorschlag? [Geben Sie uns Rückmeldung](https://www.aishort.top/de/feedback)

## Wie sichere ich meine Prompts?

1. Öffnen Sie „Mein Konto" → Bereich „Datenverwaltung"
2. Klicken Sie auf „Daten exportieren": Eine JSON-Datei wird automatisch erzeugt und heruntergeladen

Der Export enthält Prompts, Favoriten, Sortierung und benutzerdefinierte Tags. Zum Wiederherstellen klicken Sie in der „Datenverwaltung" auf „Daten importieren" oder ziehen die JSON-Datei hinein (Fusionsregeln unter [Eigene Prompts → Prompts importieren](./user-prompts#prompts-importieren)).

> In der Online-Version stellt der Import nur Prompts und Favoriten wieder her; Sortierungs- und Tag-Felder bleiben als Backup erhalten und überschreiben weder Ihre aktuelle Sortierung noch Ihre Tags.

## Dürfen die Prompts von AiShort in kommerziellen Projekten verwendet werden?

Ja, je nach Herkunft und Lizenz:

1. Inhalte aus [Awesome ChatGPT Prompts](https://github.com/f/awesome-chatgpt-prompts) stehen unter **CC0 (Gemeinfreiheit)** ohne jede Einschränkung
2. Von AiShort erstellte Inhalte und Community-Beiträge stehen standardmäßig unter der offenen Lizenz **CC BY-SA 4.0** — kommerzielle Nutzung, Weitergabe und Bearbeitung sind erlaubt, sofern die Namensnennung von AiShort bzw. dem ursprünglichen Autor erhalten bleibt und nachgelagerte Werke ebenso offen bleiben
3. Die Rechte an **den mit einem Prompt von der KI erzeugten Inhalten** richten sich nach den Nutzungsbedingungen des verwendeten KI-Anbieters (OpenAI / Anthropic / Google usw.) und liegen in den meisten Fällen bei Ihnen
4. Ausnahme sind die sehr wenigen Prompt-Karten, die ausdrücklich mit „nur für den persönlichen Gebrauch" gekennzeichnet sind

## Wie steige ich in der Stufe auf? Wozu dient sie?

Die Stufe wird automatisch anhand der **Anzahl der öffentlich in der Community geteilten Prompts** berechnet, insgesamt 10 Stufen (L0–L9, auf der Seite als L00–L09 angezeigt), von Neuling bis Sternenstaub, mit Schwellenwerten von 0 / 1 / 3 / 8 / 18 / 35 / 60 / 100 / 160 / 260 Prompts.

- Das Stufenabzeichen oben in „Meine Sammlung" und die Seite [Mein Konto](./account#meine-stufe) zeigen die aktuelle Stufe und den Fortschritt
- Die Stufe ist nur eine Community-Auszeichnung: Sie beeinflusst weder die Nutzung noch die Favoriten noch den Export der Prompts

## Werden meine Daten preisgegeben, wenn ich mit AiShort einen Prompt kopiere?

Nein. Die Prompts von AiShort sind als statische JSON in den Website-Ressourcen verpackt, und **der Kopiervorgang findet lokal in der Zwischenablage Ihres Browsers statt**.

**Die Inhalte, die Sie in die Platzhalter eintragen, und die Antworten der KI** werden direkt zwischen Ihnen und der gewählten KI-Plattform (ChatGPT / Claude / Gemini / DeepSeek usw.) übertragen — AiShort sieht sie nicht.

Zur Klarstellung: Beim Kopieren eines **kuratierten Prompts** wird ein **anonymes Zählereignis** an das Backend gesendet (POST `/cards/<id>/copy`), ausschließlich zur Messung der Beliebtheit jedes Prompts (die auf der Karte angezeigte „Anzahl der Kopien"). **Übertragen wird nur die Karten-ID** — nicht Ihre Eingaben, keine persönlichen Daten, keine Zuordnung zu Ihrer Identität. Das Kopieren von Community-Prompts wird nicht gezählt.

**Nach der Anmeldung** werden Favoritenliste, eigene Prompts und Community-Beiträge zur geräteübergreifenden Synchronisierung mit dem Backend abgeglichen und sind jederzeit als JSON exportierbar.

Die Online-Seite erfasst außerdem anonyme Besucherquellen (z. B. über welche KI-Dienste Besucher kommen) und Seitenaufrufe, um das Produkt zu verbessern, ohne Personen zu identifizieren. Die Browser-Erweiterung speichert Einstellungen und Anmeldestatus im lokalen Speicher der Erweiterung und liest nicht die Inhalte der von Ihnen besuchten Webseiten. Weitere Details in der [Datenschutzrichtlinie](../privacy-policy).

## Verwandte Dokumentation

- [Erste Schritte](./getting-started) - Grundlegende Nutzung
- [Meine Sammlung](./my-collection) - Favoriten und Tag-Verwaltung
- [Community-Prompts](./community) - Entdecken und Teilen
- [Kontoverwaltung](./account) - Anmeldung, Stufen und Datenverwaltung
