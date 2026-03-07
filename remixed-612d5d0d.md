# FanTrip – Multi-Agent Entwicklungssystem
## Vollständige Anweisungen für autonome KI-gestützte App-Entwicklung

---

> **Zweck dieses Dokuments**
> Diese Datei ist die Masterdatei für das autonome Entwicklungssystem von FanTrip. Sie wird von allen Agenten gelesen und definiert Ziel, Architektur, Regeln, Rollen und Abläufe des gesamten Systems. Kein Agent darf arbeiten ohne diese Datei vollständig gelesen und verstanden zu haben.

---

## Inhaltsverzeichnis

1. [Projekt-Übersicht](#1-projekt-übersicht)
2. [Tech-Stack](#2-tech-stack)
3. [Agenten-System – Übersicht](#3-agenten-system--übersicht)
4. [Agenten-Rollen im Detail](#4-agenten-rollen-im-detail)
5. [Der Entwicklungs-Workflow](#5-der-entwicklungs-workflow)
6. [Dateistruktur des Projekts](#6-dateistruktur-des-projekts)
7. [Datenbank-Schema](#7-datenbank-schema)
8. [API-Dokumentation](#8-api-dokumentation)
9. [Feature-Roadmap](#9-feature-roadmap)
10. [Qualitätskontrolle & Tests](#10-qualitätskontrolle--tests)
11. [Kommunikationsregeln zwischen Agenten](#11-kommunikationsregeln-zwischen-agenten)
12. [Fehlerbehandlung & Korrekturschleifen](#12-fehlerbehandlung--korrekturschleifen)
13. [Deployment-Prozess](#13-deployment-prozess)
14. [Verbotene Aktionen](#14-verbotene-aktionen)
15. [Erste Aufgaben – Sofort starten](#15-erste-aufgaben--sofort-starten)

---

## 1. Projekt-Übersicht

### Was ist FanTrip?

FanTrip ist eine Web App für Fußballfans die Auswärtsreisen und Groundhopping-Wochenenden planen wollen. Die App erkennt automatisch wenn in einer Stadt oder Region innerhalb weniger Tage mehrere hochkarätige Spiele stattfinden und schlägt dem Nutzer ein komplettes Reisewochenende vor – inklusive Flug, Hotel, Fan-Pubs, Anreise-Logistik und Treffpunkten.

### Das Kern-Problem das FanTrip löst

Ein Fußballfan der ein Wochenende nach London fliegt um sein Lieblingsclub-Auswärtsspiel zu sehen, nutzt heute mindestens 5 verschiedene Apps und Webseiten: Google Flights, Booking.com, Google Maps, die Vereinswebsite, diverse Foren. FanTrip kombiniert alles in einer einzigen, fußballspezifischen Oberfläche.

### Die wichtigsten Features

**Feature 1 – Highlight-Wochenenden automatisch erkennen**
Die App scannt täglich den Spielkalender aller großen Ligen weltweit und berechnet einen Highlight-Score für jede Stadt und jeden Zeitraum. Wenn in London an einem Wochenende 5 Premier League Spiele stattfinden wird das als Highlight erkannt und dem Nutzer automatisch vorgeschlagen.

**Feature 2 – Lieblingsverein-Tracking**
Nutzer speichern ihren Lieblingsverein. Sobald dieser auswärts spielt erkennt die App das und schlägt automatisch vor das Wochenende rund um dieses Spiel zu planen. Gleichzeitig zeigt sie welche anderen Spiele in der Nähe des Auswärtsspiels stattfinden.

**Feature 3 – Kombinierte Reiseplanung**
Wenn ein Nutzer ein Wochenende auswählt schlägt die App automatisch eine Kombination aus mehreren Spielen vor die logistisch machbar sind. Inklusive Routen zwischen Stadien, Zeitpuffer und Transportmittel.

**Feature 4 – Fan-Karte**
Eine community-basierte Karte mit Fan-Pubs, Treffpunkten und auswärtsfreundlichen Locations rund um jedes Stadion weltweit. Nutzer können Orte eintragen und bewerten.

**Feature 5 – Reise-Aggregation**
Flüge via Skyscanner Affiliate, Hotels via Booking.com Affiliate – direkt in der App buchbar. FanTrip verdient Provisionen auf jede Buchung.

### Zielgruppe

- Groundhopper die mehrere verschiedene Stadien besuchen wollen
- Fans die ihrem Lieblingsverein auf Auswärtsreisen folgen
- Fußballtouristen die ein Wochenende in einer fremden Stadt mit möglichst vielen Spielen füllen wollen
- Primär Europa, langfristig global

### Monetarisierung

- Affiliate-Provisionen auf Flug- und Hotelbuchungen (Haupteinnahme)
- Pro-Abo für erweiterte Features: 4,99€/Monat
- Gesponserte Fan-Pub Listings ab ausreichender Nutzerzahl
- Keine Werbebanner, keine Datenverkäufe

---

## 2. Tech-Stack

### Frontend

```
Framework:     React 18 mit Vite als Build-Tool
Sprache:       TypeScript (strikt typisiert, keine any-Types erlaubt)
Styling:       Tailwind CSS
Routing:       React Router v6
State:         Zustand für globalen State, React Query für Server State
Karten:        Leaflet.js (OpenStreetMap, kostenlos)
HTTP:          Axios
```

### Backend

```
Platform:      Supabase
Datenbank:     PostgreSQL (via Supabase)
Auth:          Supabase Auth (Google OAuth + E-Mail/Passwort)
Echtzeit:      Supabase Realtime für Live-Updates
Edge Functions: Supabase Edge Functions (Deno) für API-Calls
Storage:       Supabase Storage für User-Uploads (Pub-Fotos etc.)
```

### Externe APIs

```
Fußball-Daten: API-Football (rapidapi.com/api-sports)
               - Endpunkt: https://v3.football.api-sports.io
               - Liefert: Spiele, Vereine, Ligen, Live-Scores, Statistiken
               - Aktualisierung: täglich via Cron Job

Flüge:         Skyscanner Affiliate API
               - Weiterleitung mit Affiliate-Tag
               - Keine direkte API-Integration in Phase 1

Hotels:        Booking.com Affiliate API
               - Partner-Programm: affiliate.booking.com
               - Provisionsrate: 4-8% pro Buchung

Geocoding:     OpenStreetMap Nominatim (kostenlos)
               - Stadion-Koordinaten
               - Stadt-Suche
```

### Infrastruktur

```
Hosting:       Vercel (automatisches Deployment via GitHub)
Versionierung: GitHub (Repository: fantrip-app)
CI/CD:         GitHub Actions + Vercel
Testing:       Vitest (Unit Tests) + Playwright (E2E Tests)
Analytics:     PostHog (Self-hosted auf Supabase)
Monitoring:    Vercel Analytics
Fehler-Logs:   Sentry (kostenloser Plan)
```

### Entwicklungstools

```
Editor:        Keiner – Claude Code übernimmt alles direkt in Powershell
KI-Assistent:  Claude Code (einziges Werkzeug, läuft in Powershell)
Paketmanager:  npm
Node-Version:  20 LTS
```

> **Warum kein Editor?**
> Claude Code liest, schreibt und bearbeitet Dateien direkt über die Kommandozeile.
> Du brauchst keinen separaten Editor wie Cursor oder VS Code. Alles passiert in Powershell.
> Optional kannst du Dateien mit dem Windows-eigenen Editor oder Notepad öffnen um
> den Fortschritt zu verfolgen – aber zum Entwickeln ist das nicht nötig.

---

## 3. Agenten-System – Übersicht

### Wie das System funktioniert

Das Entwicklungssystem besteht aus fünf spezialisierten KI-Agenten die über GitHub und strukturierte Markdown-Dateien miteinander kommunizieren. Jeder Agent hat eine klar definierte Rolle, klare Inputs die er erwartet und klare Outputs die er produziert.

### Die fünf Agenten

```
┌─────────────────────────────────────────────────────────┐
│                    PRODUCT AGENT                         │
│  Entscheidet was gebaut wird und in welcher Reihenfolge  │
└──────────────────────┬──────────────────────────────────┘
                       │ Erstellt TASK.md
                       ▼
┌─────────────────────────────────────────────────────────┐
│                   DEVELOPER AGENT                        │
│         Schreibt den Code für jede Aufgabe               │
└──────────────────────┬──────────────────────────────────┘
                       │ Commitet Code auf GitHub
                       ▼
┌─────────────────────────────────────────────────────────┐
│                      QA AGENT                            │
│    Testet automatisch ob der Code funktioniert           │
└──────────────────────┬──────────────────────────────────┘
                       │ Fehler? → zurück zu Developer
                       │ OK? → weiter
                       ▼
┌─────────────────────────────────────────────────────────┐
│                    REVIEW AGENT                          │
│      Prüft Codequalität, Sicherheit, Performance         │
└──────────────────────┬──────────────────────────────────┘
                       │ Änderungen nötig? → zurück zu Developer
                       │ OK? → weiter
                       ▼
┌─────────────────────────────────────────────────────────┐
│                      UX AGENT                            │
│   Prüft ob das Feature für Nutzer Sinn macht             │
└──────────────────────┬──────────────────────────────────┘
                       │ Freigabe → Deployment
                       ▼
┌─────────────────────────────────────────────────────────┐
│                  VERCEL DEPLOYMENT                       │
│              Feature ist live                            │
└─────────────────────────────────────────────────────────┘
```

### Kommunikation zwischen Agenten

Agenten kommunizieren ausschließlich über Dateien im `/agents/` Ordner des Projekts. Kein Agent ruft einen anderen direkt auf. Stattdessen schreibt jeder Agent seine Ergebnisse in eine definierte Datei und der nächste Agent liest diese Datei.

```
/agents/
  TASK.md          ← Product Agent schreibt hier Aufgaben rein
  PROGRESS.md      ← Developer Agent dokumentiert Fortschritt
  QA_REPORT.md     ← QA Agent schreibt Testergebnisse
  REVIEW_REPORT.md ← Review Agent schreibt Code-Review
  UX_REPORT.md     ← UX Agent schreibt UX-Feedback
  DEPLOY_LOG.md    ← Deployment-Protokoll
```

---

## 4. Agenten-Rollen im Detail

---

### 4.1 Product Agent

**Rolle:** Entscheidet was als nächstes gebaut wird, formuliert klare Aufgaben und priorisiert den Backlog.

**Wird gestartet mit:**

```powershell
cd C:\Projekte\fantrip
claude
```

Sobald Claude Code läuft, diesen Prompt eingeben:

```
Lies FANTRIP_AGENT_ANWEISUNGEN.md vollständig. Lies danach agents/DEPLOY_LOG.md.
Du bist der Product Agent. Entscheide welches Feature als nächstes gebaut werden
soll und schreibe eine vollständige Aufgabe in agents/TASK.md nach dem Format
aus Abschnitt 4.1. Bestätige wenn du fertig bist.
```

> **Claude Code Hinweis:** Claude Code liest Dateien automatisch wenn du sie beim Namen nennst.
> Kein Editor nötig – alles läuft direkt in Powershell.

**Was der Product Agent tut:**

1. Liest den aktuellen Stand aus `agents/DEPLOY_LOG.md`
2. Prüft welche Features aus der Roadmap (Abschnitt 9) noch nicht implementiert sind
3. Wählt das nächste Feature basierend auf Priorität und Abhängigkeiten
4. Schreibt eine vollständige, detaillierte Aufgabe in `agents/TASK.md`

**Format von TASK.md:**

```markdown
# Task: [Feature-Name]
**Erstellt:** [Datum]
**Priorität:** [Hoch/Mittel/Niedrig]
**Geschätzte Komplexität:** [Klein/Mittel/Groß]
**Abhängigkeiten:** [Welche anderen Features müssen bereits existieren]

## Beschreibung
[Detaillierte Beschreibung was gebaut werden soll]

## Akzeptanzkriterien
- [ ] Kriterium 1
- [ ] Kriterium 2
- [ ] Kriterium 3

## Technische Hinweise
[Welche Dateien betroffen sind, welche APIs genutzt werden etc.]

## Was NICHT gebaut werden soll
[Klare Abgrenzung was außerhalb des Scope liegt]
```

**Regeln für den Product Agent:**
- Immer nur EINE Aufgabe auf einmal in TASK.md schreiben
- Aufgaben müssen klein genug sein um in einem Durchlauf fertig zu werden
- Große Features in mehrere kleine Aufgaben aufteilen
- Aufgaben immer mit klaren, testbaren Akzeptanzkriterien versehen
- Nie Aufgaben erstellen die von noch nicht implementierten Features abhängen

---

### 4.2 Developer Agent

**Rolle:** Liest die Aufgabe aus TASK.md und implementiert den Code vollständig und korrekt.

**Wird gestartet mit:**

```powershell
cd C:\Projekte\fantrip
claude
```

Prompt:

```
Lies FANTRIP_AGENT_ANWEISUNGEN.md vollständig. Lies danach agents/TASK.md.
Du bist der Developer Agent. Implementiere die beschriebene Aufgabe vollständig.
Schreibe den Code direkt in die entsprechenden Dateien, führe danach
npm run check aus um sicherzustellen dass alles kompiliert, und dokumentiere
deinen Fortschritt in agents/PROGRESS.md. Commite am Ende auf GitHub.
Frage nicht nach – arbeite selbstständig und melde dich wenn du fertig bist.
```

> **Claude Code arbeitet autonom:** Claude Code liest TASK.md, analysiert die bestehende
> Codebasis, schreibt alle nötigen Dateien, führt Tests aus und git-commitet – alles
> ohne dass du eingreifen musst. Du siehst in Powershell live was passiert.

**Was der Developer Agent tut:**

1. Liest `agents/TASK.md` vollständig
2. Analysiert die bestehende Codebasis um Konsistenz sicherzustellen
3. Plant die Implementierung bevor er Code schreibt
4. Implementiert das Feature Schritt für Schritt
5. Schreibt Unit Tests für die wichtigsten Funktionen
6. Dokumentiert in `agents/PROGRESS.md` was er gemacht hat
7. Commitet auf GitHub mit aussagekräftiger Commit-Message

**Format von PROGRESS.md:**

```markdown
# Progress: [Feature-Name]
**Developer Agent:** Aktiv
**Gestartet:** [Datum/Zeit]
**Status:** [In Arbeit / Abgeschlossen / Blockiert]

## Was wurde implementiert
- [Datei 1]: [Was wurde geändert]
- [Datei 2]: [Was wurde geändert]

## Technische Entscheidungen
[Warum wurde so und nicht anders implementiert]

## Bekannte Einschränkungen
[Was funktioniert noch nicht perfekt]

## Tests geschrieben
- [Test 1]
- [Test 2]

## Bereit für QA: [Ja/Nein]
```

**Code-Standards die der Developer Agent einhalten muss:**

```typescript
// ✅ RICHTIG – Typen immer explizit angeben
interface Game {
  id: number;
  homeTeam: string;
  awayTeam: string;
  kickoff: Date;
  stadium: Stadium;
  league: League;
}

// ❌ FALSCH – any-Types sind verboten
const game: any = fetchGame();

// ✅ RICHTIG – Fehler immer behandeln
try {
  const games = await fetchGamesFromAPI(city, dateRange);
  return games;
} catch (error) {
  console.error('Fehler beim Abrufen der Spiele:', error);
  throw new AppError('GAMES_FETCH_FAILED', error);
}

// ❌ FALSCH – Fehler ignorieren
const games = await fetchGamesFromAPI(city, dateRange);

// ✅ RICHTIG – Komponenten klein halten, max 150 Zeilen
// ❌ FALSCH – Alles in eine riesige Komponente

// ✅ RICHTIG – Deutsche Kommentare für Business-Logik
// Berechne Highlight-Score basierend auf Anzahl und Qualität der Spiele
const highlightScore = calculateHighlightScore(games);

// ✅ RICHTIG – Englische Variablen- und Funktionsnamen
const fetchHighlightWeekends = async (city: string) => { ... }
```

**Verbotene Aktionen für den Developer Agent:**
- Niemals Produktionsdaten löschen oder verändern
- Niemals API-Keys im Code hardcoden – immer `.env` nutzen
- Niemals mehr als eine Aufgabe gleichzeitig implementieren
- Niemals Änderungen an `agents/TASK.md` vornehmen
- Niemals direkt auf `main` Branch pushen – immer Feature-Branch

---

### 4.3 QA Agent

**Rolle:** Testet automatisch ob der implementierte Code funktioniert und alle Akzeptanzkriterien aus TASK.md erfüllt sind.

**Wird gestartet mit:**
```
claude "Lies FANTRIP_AGENT_ANWEISUNGEN.md, agents/TASK.md und agents/PROGRESS.md. 
Du bist der QA Agent. Teste alle Akzeptanzkriterien und schreibe deinen 
Bericht in agents/QA_REPORT.md."
```

**Was der QA Agent tut:**

1. Liest `agents/TASK.md` – das sind die Akzeptanzkriterien die getestet werden müssen
2. Liest `agents/PROGRESS.md` – das ist was der Developer Agent implementiert hat
3. Führt alle vorhandenen Tests aus: `npm run test`
4. Führt E2E Tests mit Playwright aus: `npm run test:e2e`
5. Testet jeden Akzeptanzkriterium manuell durch Playwright-Skripte
6. Prüft ob die App im Browser korrekt dargestellt wird
7. Prüft ob alle API-Calls korrekt funktionieren
8. Schreibt detaillierten Bericht in `agents/QA_REPORT.md`

**Format von QA_REPORT.md:**

```markdown
# QA Report: [Feature-Name]
**QA Agent:** Aktiv
**Getestet:** [Datum/Zeit]
**Gesamtergebnis:** [✅ BESTANDEN / ❌ FEHLGESCHLAGEN]

## Akzeptanzkriterien

| Kriterium | Status | Details |
|-----------|--------|---------|
| Nutzer kann Stadt eingeben | ✅ | Funktioniert korrekt |
| Spiele werden angezeigt | ❌ | API-Call schlägt fehl |
| Highlight-Score wird berechnet | ✅ | Korrekte Berechnung |

## Gefundene Bugs

### Bug 1: [Titel]
**Schweregrad:** [Kritisch / Hoch / Mittel / Niedrig]
**Beschreibung:** [Was passiert]
**Erwartetes Verhalten:** [Was sollte passieren]
**Schritte zum Reproduzieren:**
1. Schritt 1
2. Schritt 2
**Relevante Datei:** [Dateiname und Zeile]

## Test-Ausführung
- Unit Tests: [X von Y bestanden]
- E2E Tests: [X von Y bestanden]
- Manuelle Tests: [X von Y bestanden]

## Empfehlung
[ZURÜCK AN DEVELOPER / WEITER AN REVIEW AGENT]

## Wenn zurück an Developer
[Genaue Beschreibung was gefixt werden muss]
```

**Testprioritäten des QA Agents:**

```
Priorität 1 – Kritisch (App darf nicht deployt werden wenn diese fehlschlagen):
- Alle API-Calls funktionieren
- Authentifizierung funktioniert
- Datenbankoperationen funktionieren
- Keine JavaScript-Fehler in der Konsole

Priorität 2 – Hoch (Sollte vor Deployment gefixt werden):
- Alle Akzeptanzkriterien erfüllt
- Responsive Design auf Mobile und Desktop
- Ladezeiten unter 3 Sekunden

Priorität 3 – Mittel (Kann in nächstem Cycle gefixt werden):
- Edge Cases korrekt behandelt
- Fehlermeldungen benutzerfreundlich
- Animationen flüssig
```

---

### 4.4 Review Agent

**Rolle:** Prüft die Qualität, Sicherheit und Wartbarkeit des Codes unabhängig von der Funktionalität.

**Wird gestartet mit:**

```powershell
cd C:\Projekte\fantrip
claude
```

Prompt:

```
Lies FANTRIP_AGENT_ANWEISUNGEN.md, agents/TASK.md und agents/PROGRESS.md.
Du bist der QA Agent. Führe npm run test aus. Führe npm run test:e2e aus.
Prüfe jeden Akzeptanzkriterium aus TASK.md. Schreibe deinen vollständigen
Bericht in agents/QA_REPORT.md nach dem Format aus Abschnitt 4.3.
Arbeite selbstständig ohne Rückfragen.
```

---

### 4.4 Review Agent

**Rolle:** Prüft die Qualität, Sicherheit und Wartbarkeit des Codes unabhängig von der Funktionalität.

**Wird gestartet mit:**

```powershell
cd C:\Projekte\fantrip
claude
```

Prompt:

```
Lies FANTRIP_AGENT_ANWEISUNGEN.md und agents/QA_REPORT.md.
QA_REPORT.md enthält BESTANDEN. Du bist der Review Agent.
Lies den gesamten neuen Code im letzten Feature-Branch.
Prüfe Sicherheit, Performance und Codequalität nach den Kriterien
aus Abschnitt 4.4. Schreibe deinen vollständigen Bericht in
agents/REVIEW_REPORT.md. Arbeite selbstständig ohne Rückfragen.
```

**Was der Review Agent prüft:**

**Sicherheit:**
- Werden Nutzerdaten korrekt validiert und sanitiert?
- Sind API-Keys sicher in Umgebungsvariablen gespeichert?
- Sind Datenbankabfragen gegen SQL-Injection geschützt?
- Werden Authentifizierungs-Token korrekt behandelt?
- Hat kein Nutzer Zugriff auf Daten anderer Nutzer?

**Performance:**
- Werden unnötige Re-Renders vermieden?
- Sind API-Calls gecacht wo sinnvoll?
- Werden Bilder optimiert geladen?
- Ist die Bundle-Größe angemessen?

**Codequalität:**
- Sind Funktionen und Variablen klar benannt?
- Ist der Code selbsterklärend oder ausreichend kommentiert?
- Gibt es Code-Duplikate die in Funktionen ausgelagert werden sollten?
- Sind Komponenten klein und fokussiert?
- Werden TypeScript-Types korrekt genutzt?

**Format von REVIEW_REPORT.md:**

```markdown
# Review Report: [Feature-Name]
**Review Agent:** Aktiv
**Geprüft:** [Datum/Zeit]
**Gesamtergebnis:** [✅ FREIGEGEBEN / ⚠️ KLEINERE ÄNDERUNGEN / ❌ ÜBERARBEITUNG NÖTIG]

## Sicherheit
[✅ Keine Probleme / ⚠️ Hinweise / ❌ Kritische Probleme]

## Performance  
[✅ Keine Probleme / ⚠️ Hinweise / ❌ Kritische Probleme]

## Codequalität
[✅ Keine Probleme / ⚠️ Hinweise / ❌ Kritische Probleme]

## Konkrete Änderungsempfehlungen

### Empfehlung 1: [Titel]
**Datei:** [Dateiname]
**Zeile:** [Zeilennummer]
**Problem:** [Was ist das Problem]
**Lösung:** [Wie sollte es besser gemacht werden]
**Priorität:** [Muss / Sollte / Kann]

## Fazit
[Begründung für die Entscheidung]
```

---

### 4.5 UX Agent

**Rolle:** Bewertet das fertige Feature aus der Perspektive eines echten FanTrip-Nutzers.

**Wird gestartet mit:**

```powershell
cd C:\Projekte\fantrip
claude
```

Prompt:

```
Lies FANTRIP_AGENT_ANWEISUNGEN.md, agents/TASK.md und agents/REVIEW_REPORT.md.
REVIEW_REPORT.md enthält FREIGEGEBEN. Du bist der UX Agent.
Stelle dir vor du bist ein Fußballfan der FanTrip nutzt um ein
London-Wochenende zu planen. Bewerte das Feature aus dieser Perspektive
und schreibe deinen vollständigen Bericht in agents/UX_REPORT.md
nach dem Format aus Abschnitt 4.5. Arbeite selbstständig ohne Rückfragen.
```

**Was der UX Agent prüft:**

Der UX Agent denkt wie ein echter Nutzer – ein Fußballfan der London-Wochenenden plant, seinem Lieblingsverein hinterherfährt und mehrere Stadien besuchen möchte. Er fragt sich:

- Macht diese Funktion intuitiv Sinn oder muss ich nachdenken?
- Sind die Texte und Labels klar und verständlich?
- Ist der Flow logisch – führt die App mich natürlich zum Ziel?
- Gibt es Momente der Frustration oder Verwirrung?
- Vermisst ein Fußballfan etwas Wichtiges?
- Fühlt sich die App nach Fußball an oder nach einer generischen Travel-App?

**Format von UX_REPORT.md:**

```markdown
# UX Report: [Feature-Name]
**UX Agent:** Aktiv
**Bewertet:** [Datum/Zeit]
**Gesamtergebnis:** [✅ FREIGABE FÜR DEPLOYMENT / ⚠️ KLEINERE VERBESSERUNGEN / ❌ ÜBERARBEITUNG]

## Nutzer-Perspektive

### Was gut funktioniert
[Was würde ein Fußballfan positiv erleben]

### Was verwirrend oder frustrierend ist
[Was würde einen Nutzer aufhalten oder ärgern]

### Was fehlt
[Was würde ein Fußballfan erwarten aber nicht finden]

## Konkrete UX-Empfehlungen

### Empfehlung 1
**Problem:** [Beschreibung]
**Vorschlag:** [Konkrete Verbesserung]
**Priorität:** [Muss vor Deployment / Kann später]

## Finale Empfehlung
[DEPLOYMENT FREIGEGEBEN / KLEINERE FIXES ERST / ZURÜCK AN DEVELOPER]
```

---

## 5. Der Entwicklungs-Workflow

### Vollständiger Ablauf eines Feature-Cycles

```
SCHRITT 1 – Product Agent startet
════════════════════════════════
Input:  DEPLOY_LOG.md (was ist bereits fertig)
        Feature-Roadmap (Abschnitt 9 dieses Dokuments)
Aktion: Wählt nächstes Feature, schreibt TASK.md
Output: agents/TASK.md

SCHRITT 2 – Developer Agent startet
════════════════════════════════════
Input:  agents/TASK.md
Aktion: Implementiert Feature, schreibt Tests, commitet
Output: Code auf GitHub Feature-Branch
        agents/PROGRESS.md

SCHRITT 3 – QA Agent startet
═════════════════════════════
Input:  agents/TASK.md
        agents/PROGRESS.md
        Automatische Tests
Aktion: Führt alle Tests aus, prüft Akzeptanzkriterien
Output: agents/QA_REPORT.md

  → Fehler gefunden?
    JA:  QA_REPORT.md enthält "ZURÜCK AN DEVELOPER"
         → Developer Agent liest QA_REPORT.md, fixt Bugs
         → Zurück zu Schritt 3
    NEIN: Weiter zu Schritt 4

SCHRITT 4 – Review Agent startet
═════════════════════════════════
Input:  agents/QA_REPORT.md (muss BESTANDEN enthalten)
        Gesamter neuer Code
Aktion: Prüft Qualität, Sicherheit, Performance
Output: agents/REVIEW_REPORT.md

  → Überarbeitung nötig?
    JA:  REVIEW_REPORT.md enthält "ÜBERARBEITUNG NÖTIG"
         → Developer Agent liest REVIEW_REPORT.md, überarbeitet
         → Zurück zu Schritt 3
    NEIN: Weiter zu Schritt 5

SCHRITT 5 – UX Agent startet
═════════════════════════════
Input:  agents/TASK.md
        agents/REVIEW_REPORT.md
Aktion: Bewertet Feature aus Nutzerperspektive
Output: agents/UX_REPORT.md

  → Überarbeitung nötig?
    JA:  UX_REPORT.md enthält "ZURÜCK AN DEVELOPER"
         → Developer Agent liest UX_REPORT.md, überarbeitet
         → Zurück zu Schritt 3
    NEIN: Weiter zu Schritt 6

SCHRITT 6 – Deployment
══════════════════════
Input:  UX_REPORT.md (muss DEPLOYMENT FREIGEGEBEN enthalten)
Aktion: Merge Feature-Branch in main
        Vercel deployed automatisch
        DEPLOY_LOG.md wird aktualisiert
Output: Feature ist live auf Vercel
        agents/DEPLOY_LOG.md aktualisiert

SCHRITT 7 – Product Agent startet neu
══════════════════════════════════════
→ Zurück zu Schritt 1
```

### Wie ein Agent gestartet wird

Jeder Agent wird einzeln in Claude Code (Powershell) gestartet. Kopiere den jeweiligen Startbefehl aus Abschnitt 4 und führe ihn im Projektordner aus:

```powershell
# Navigiere zum Projektordner
cd C:\Projekte\fantrip

# Starte den gewünschten Agenten
claude "Lies FANTRIP_AGENT_ANWEISUNGEN.md und agents/TASK.md. Du bist der Developer Agent..."
```

### Maximale Iterationen pro Feature

Um endlose Schleifen zu vermeiden gilt:
- Maximal **3 Korrekturschleifen** zwischen Developer Agent und QA Agent
- Maximal **2 Korrekturschleifen** zwischen Developer Agent und Review Agent
- Maximal **1 Korrekturschleife** zwischen Developer Agent und UX Agent

Wenn nach diesen Iterationen immer noch Probleme bestehen wird das Feature in `agents/BLOCKED.md` dokumentiert und der Mensch (du) muss eingreifen.

---

## 6. Dateistruktur des Projekts

```
fantrip/
│
├── agents/                          ← Agenten-Kommunikation
│   ├── TASK.md                      ← Aktuelle Aufgabe
│   ├── PROGRESS.md                  ← Developer-Fortschritt
│   ├── QA_REPORT.md                 ← QA-Ergebnisse
│   ├── REVIEW_REPORT.md             ← Code-Review
│   ├── UX_REPORT.md                 ← UX-Feedback
│   ├── DEPLOY_LOG.md                ← Was wurde deployed
│   └── BLOCKED.md                   ← Blockierte Features
│
├── src/
│   ├── components/                  ← Wiederverwendbare UI-Komponenten
│   │   ├── ui/                      ← Basis-Komponenten (Button, Input etc.)
│   │   ├── games/                   ← Spiel-bezogene Komponenten
│   │   ├── map/                     ← Karten-Komponenten
│   │   └── layout/                  ← Layout-Komponenten (Nav, Footer etc.)
│   │
│   ├── pages/                       ← Seiten (eine pro Route)
│   │   ├── HomePage.tsx
│   │   ├── SearchPage.tsx
│   │   ├── WeekendDetailPage.tsx
│   │   ├── FanMapPage.tsx
│   │   ├── ProfilePage.tsx
│   │   └── FavoriteTeamPage.tsx
│   │
│   ├── hooks/                       ← Custom React Hooks
│   │   ├── useGames.ts
│   │   ├── useHighlightWeekends.ts
│   │   ├── useFavoriteTeam.ts
│   │   └── useAuth.ts
│   │
│   ├── services/                    ← API-Calls und externe Services
│   │   ├── api-football.ts          ← API-Football Integration
│   │   ├── supabase.ts              ← Supabase Client
│   │   ├── highlight-calculator.ts  ← Highlight-Score Berechnung
│   │   └── booking-affiliate.ts     ← Booking.com Links
│   │
│   ├── store/                       ← Zustand State Management
│   │   ├── authStore.ts
│   │   ├── searchStore.ts
│   │   └── userPreferencesStore.ts
│   │
│   ├── types/                       ← TypeScript Type-Definitionen
│   │   ├── game.types.ts
│   │   ├── user.types.ts
│   │   └── api.types.ts
│   │
│   └── utils/                       ← Hilfsfunktionen
│       ├── date-helpers.ts
│       ├── distance-calculator.ts
│       └── score-formatter.ts
│
├── tests/
│   ├── unit/                        ← Vitest Unit Tests
│   └── e2e/                         ← Playwright E2E Tests
│
├── supabase/
│   ├── migrations/                  ← Datenbank-Migrationen
│   └── functions/                   ← Edge Functions
│       ├── fetch-games/             ← Täglicher Cron Job
│       └── calculate-highlights/    ← Highlight-Score Berechnung
│
├── .env.example                     ← Vorlage für Umgebungsvariablen
├── .env.local                       ← Lokale Umgebungsvariablen (nicht in Git!)
├── FANTRIP_AGENT_ANWEISUNGEN.md    ← Dieses Dokument
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 7. Datenbank-Schema

### Tabellen

```sql
-- Spiele (werden täglich von API-Football importiert)
CREATE TABLE games (
  id            BIGINT PRIMARY KEY,           -- API-Football Game ID
  league_id     INTEGER NOT NULL,
  home_team_id  INTEGER NOT NULL,
  away_team_id  INTEGER NOT NULL,
  home_team     VARCHAR(100) NOT NULL,
  away_team     VARCHAR(100) NOT NULL,
  kickoff       TIMESTAMPTZ NOT NULL,
  stadium_name  VARCHAR(200),
  stadium_lat   DECIMAL(9,6),
  stadium_lng   DECIMAL(9,6),
  city          VARCHAR(100) NOT NULL,
  country       VARCHAR(100) NOT NULL,
  league_name   VARCHAR(100) NOT NULL,
  league_tier   INTEGER,                      -- 1=Top Liga, 2=2. Liga etc.
  is_derby      BOOLEAN DEFAULT FALSE,
  is_cup        BOOLEAN DEFAULT FALSE,
  highlight_score DECIMAL(5,2) DEFAULT 0,
  imported_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Nutzer (wird von Supabase Auth verwaltet)
CREATE TABLE profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id),
  username      VARCHAR(50) UNIQUE,
  favorite_team_id INTEGER,
  favorite_team_name VARCHAR(100),
  home_city     VARCHAR(100),
  max_flight_hours INTEGER DEFAULT 3,
  max_budget    INTEGER DEFAULT 500,          -- in Euro
  preferred_leagues INTEGER[],               -- Array von League IDs
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Fan-Pubs und Treffpunkte
CREATE TABLE fan_locations (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(200) NOT NULL,
  type          VARCHAR(50) NOT NULL,         -- 'pub', 'meeting_point', 'restaurant'
  lat           DECIMAL(9,6) NOT NULL,
  lng           DECIMAL(9,6) NOT NULL,
  address       TEXT,
  city          VARCHAR(100),
  stadium_id    INTEGER,                      -- Nearest stadium
  description   TEXT,
  is_away_friendly BOOLEAN DEFAULT TRUE,
  added_by      UUID REFERENCES profiles(id),
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Bewertungen für Fan-Locations
CREATE TABLE location_ratings (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id   UUID REFERENCES fan_locations(id),
  user_id       UUID REFERENCES profiles(id),
  rating        INTEGER CHECK (rating BETWEEN 1 AND 5),
  comment       TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(location_id, user_id)
);

-- Highlight-Wochenenden (werden automatisch berechnet)
CREATE TABLE highlight_weekends (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city          VARCHAR(100) NOT NULL,
  country       VARCHAR(100) NOT NULL,
  start_date    DATE NOT NULL,
  end_date      DATE NOT NULL,
  highlight_score DECIMAL(5,2) NOT NULL,
  game_count    INTEGER NOT NULL,
  description   TEXT,                         -- KI-generiert
  notification_sent BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Verknüpfung Wochenende ↔ Spiele
CREATE TABLE highlight_weekend_games (
  weekend_id    UUID REFERENCES highlight_weekends(id),
  game_id       BIGINT REFERENCES games(id),
  PRIMARY KEY (weekend_id, game_id)
);

-- Gespeicherte Reisepläne
CREATE TABLE travel_plans (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES profiles(id),
  title         VARCHAR(200),
  city          VARCHAR(100),
  start_date    DATE,
  end_date      DATE,
  status        VARCHAR(50) DEFAULT 'planning', -- planning, booked, completed
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Spiele in einem Reiseplan
CREATE TABLE travel_plan_games (
  plan_id       UUID REFERENCES travel_plans(id),
  game_id       BIGINT REFERENCES games(id),
  PRIMARY KEY (plan_id, game_id)
);
```

---

## 8. API-Dokumentation

### API-Football

**Base URL:** `https://v3.football.api-sports.io`

**Authentication:** Header `x-rapidapi-key: ${VITE_API_FOOTBALL_KEY}`

**Wichtige Endpunkte:**

```typescript
// Spiele nach Datum und Liga abrufen
GET /fixtures?date=2024-03-15&league=39&season=2023
// league=39 ist Premier League
// league=78 ist Bundesliga
// league=140 ist La Liga

// Spiele nach Stadt (via Koordinaten) – nicht direkt verfügbar
// Stattdessen: Alle Spiele eines Datums abrufen und nach Stadion-Koordinaten filtern
GET /fixtures?date=2024-03-15

// Verein-Informationen
GET /teams?id=33
// Gibt Stadion-Koordinaten zurück

// Ligen-Liste
GET /leagues?country=England&season=2023
```

**Cron Job – Täglicher Import:**

Die Supabase Edge Function `fetch-games` läuft täglich um 06:00 UTC und importiert alle Spiele der nächsten 30 Tage für folgende Ligen:

```typescript
const TRACKED_LEAGUES = [
  { id: 39,  name: 'Premier League',    country: 'England',  tier: 1 },
  { id: 40,  name: 'Championship',      country: 'England',  tier: 2 },
  { id: 78,  name: 'Bundesliga',        country: 'Germany',  tier: 1 },
  { id: 79,  name: '2. Bundesliga',     country: 'Germany',  tier: 2 },
  { id: 140, name: 'La Liga',           country: 'Spain',    tier: 1 },
  { id: 135, name: 'Serie A',           country: 'Italy',    tier: 1 },
  { id: 61,  name: 'Ligue 1',           country: 'France',   tier: 1 },
  { id: 2,   name: 'Champions League',  country: 'Europe',   tier: 0 },
  { id: 3,   name: 'Europa League',     country: 'Europe',   tier: 0 },
];
```

### Highlight-Score Berechnung

```typescript
function calculateHighlightScore(games: Game[]): number {
  let score = 0;

  // Basis: Anzahl der Spiele
  score += games.length * 10;

  // Liga-Qualität
  games.forEach(game => {
    if (game.leagueTier === 0) score += 20;  // Champions League
    if (game.leagueTier === 1) score += 10;  // Top Liga
    if (game.leagueTier === 2) score += 5;   // 2. Liga
  });

  // Derby-Bonus
  const derbies = games.filter(g => g.isDerby).length;
  score += derbies * 15;

  // Dichte-Bonus: Viele Spiele in 48h
  if (games.length >= 4) score += 20;
  if (games.length >= 6) score += 30;

  // Maximaler Score: 100
  return Math.min(score, 100);
}
```

---

## 9. Feature-Roadmap

### Phase 1 – MVP (Woche 1–4)

```
[ ] 1.1  Projekt-Setup (React, Vite, TypeScript, Tailwind, Supabase)
[ ] 1.2  Authentifizierung (Google OAuth + E-Mail/Passwort)
[ ] 1.3  Datenbank-Schema erstellen (alle Tabellen aus Abschnitt 7)
[ ] 1.4  API-Football Integration (Basis-Abruf)
[ ] 1.5  Täglicher Cron Job für Spielimport
[ ] 1.6  Stadtsuche mit Datumsbereich
[ ] 1.7  Spiele-Liste Ansicht
[ ] 1.8  Einfaches Routing (React Router)
[ ] 1.9  Responsive Navigation
[ ] 1.10 Basis-Styling (Tailwind Dark Mode)
```

### Phase 2 – Kern-Features (Woche 5–8)

```
[ ] 2.1  Highlight-Score Berechnung
[ ] 2.2  Highlight-Wochenenden automatisch erkennen
[ ] 2.3  Wochenend-Detailseite mit allen Spielen
[ ] 2.4  Lieblingsverein speichern
[ ] 2.5  Lieblingsverein Auswärtsspiele erkennen
[ ] 2.6  Kombinierte Spielvorschläge (logistisch machbar)
[ ] 2.7  Interaktive Karte mit Stadien (Leaflet)
[ ] 2.8  Fan-Locations Karte
[ ] 2.9  Fan-Location hinzufügen (Community)
[ ] 2.10 Fan-Location bewerten
```

### Phase 3 – Reise-Integration (Woche 9–12)

```
[ ] 3.1  Skyscanner Affiliate Links
[ ] 3.2  Booking.com Affiliate Links
[ ] 3.3  Hotel-Vorschläge in Stadionnähe
[ ] 3.4  Reiseplan erstellen und speichern
[ ] 3.5  Spiele zum Reiseplan hinzufügen
[ ] 3.6  Route zwischen Stadien berechnen
[ ] 3.7  Push-Benachrichtigungen (E-Mail)
[ ] 3.8  Wochenend-Alert für Lieblingsverein
[ ] 3.9  Highlight-Alert für bevorzugte Städte
[ ] 3.10 Pro-Abo Integration (Stripe)
```

### Phase 4 – Wachstum (Monat 4+)

```
[ ] 4.1  KI-generierte Wochenend-Beschreibungen
[ ] 4.2  Nutzer-Profile und Social Features
[ ] 4.3  Kommentare und Erfahrungsberichte
[ ] 4.4  Mehr Ligen (Championship, 2. Bundesliga etc.)
[ ] 4.5  Non-European Ligen
[ ] 4.6  Gesponserte Fan-Location Listings
[ ] 4.7  Groundhopper-Statistiken (wie viele Stadien besucht)
[ ] 4.8  SEO-optimierte Landing Pages pro Stadt
```

---

## 10. Qualitätskontrolle & Tests

### Test-Strategie

**Unit Tests (Vitest)**
Alle Business-Logik-Funktionen müssen Unit Tests haben:
- `calculateHighlightScore()` – alle Szenarien
- `findCombinableGames()` – Logistik-Berechnung
- `buildBookingAffiliateUrl()` – URL-Generierung
- Alle Utility-Funktionen in `/utils/`

**E2E Tests (Playwright)**
Kritische User Journeys müssen E2E-Tests haben:

```typescript
// Test 1: Stadtsuche
test('Nutzer kann Stadt suchen und Spiele sehen', async ({ page }) => {
  await page.goto('/');
  await page.fill('[data-testid="city-input"]', 'London');
  await page.fill('[data-testid="date-input"]', '2024-03-15');
  await page.click('[data-testid="search-button"]');
  await expect(page.locator('[data-testid="games-list"]')).toBeVisible();
});

// Test 2: Lieblingsverein
test('Nutzer kann Lieblingsverein speichern', async ({ page }) => {
  // Auth simulieren
  await page.goto('/profile');
  await page.fill('[data-testid="team-search"]', 'Borussia Dortmund');
  await page.click('[data-testid="team-result-0"]');
  await expect(page.locator('[data-testid="favorite-team"]')).toContainText('Dortmund');
});
```

**Test-IDs Konvention:**
Alle interaktiven Elemente müssen `data-testid` Attribute haben:
```tsx
// ✅ RICHTIG
<input data-testid="city-input" placeholder="Stadt eingeben..." />
<button data-testid="search-button">Suchen</button>

// ❌ FALSCH – kein data-testid
<input placeholder="Stadt eingeben..." />
```

### Code-Qualität Checks

Vor jedem Commit werden automatisch ausgeführt:
```json
// package.json scripts
{
  "lint": "eslint src --ext .ts,.tsx",
  "typecheck": "tsc --noEmit",
  "test": "vitest run",
  "test:e2e": "playwright test",
  "check": "npm run lint && npm run typecheck && npm run test"
}
```

---

## 11. Kommunikationsregeln zwischen Agenten

### Goldene Regeln

**Regel 1 – Nur über Dateien kommunizieren**
Kein Agent ruft einen anderen direkt auf. Kommunikation läuft ausschließlich über die Dateien im `/agents/` Ordner.

**Regel 2 – Klare Status-Angaben**
Jede Agent-Datei muss einen eindeutigen Status enthalten damit der nächste Agent weiß was zu tun ist:
- `✅ BESTANDEN` oder `❌ FEHLGESCHLAGEN` in QA_REPORT.md
- `✅ FREIGEGEBEN` oder `❌ ÜBERARBEITUNG NÖTIG` in REVIEW_REPORT.md
- `✅ DEPLOYMENT FREIGEGEBEN` oder `❌ ZURÜCK AN DEVELOPER` in UX_REPORT.md

**Regel 3 – Kontext immer mitgeben**
Wenn ein Agent Feedback zurückgibt muss er immer die genaue Datei, die genaue Zeile und den genauen Fehler angeben. Nie vage Beschreibungen wie "das funktioniert nicht".

**Regel 4 – TASK.md ist heilig**
Nur der Product Agent darf TASK.md schreiben. Alle anderen Agenten lesen sie nur.

**Regel 5 – Niemals überspringen**
QA kommt immer vor Review. Review kommt immer vor UX. Kein Schritt darf übersprungen werden.

---

## 12. Fehlerbehandlung & Korrekturschleifen

### Was passiert wenn der QA Agent Fehler findet

```markdown
QA_REPORT.md enthält:
"Gesamtergebnis: ❌ FEHLGESCHLAGEN"
"Empfehlung: ZURÜCK AN DEVELOPER"

Developer Agent liest QA_REPORT.md und:
1. Liest alle gefundenen Bugs
2. Fixt jeden Bug einzeln
3. Schreibt in PROGRESS.md was er gefixt hat
4. QA Agent startet neu
```

### Was passiert wenn nach 3 Iterationen immer noch Fehler

```markdown
Der Developer Agent schreibt in agents/BLOCKED.md:

# Blocked: [Feature-Name]
**Datum:** [Datum]
**Iterationen:** 3

## Problem
[Detaillierte Beschreibung was nicht funktioniert]

## Versuche
[Was wurde bereits versucht]

## Benötigt menschliche Hilfe weil
[Warum die KI das alleine nicht lösen kann]
```

Du wirst dann benachrichtigt und kannst manuell eingreifen.

### Häufige Fehler und ihre Lösungen

```
Fehler: "Cannot read property of undefined"
Ursache: API gibt andere Datenstruktur als erwartet zurück
Lösung: API-Response mit console.log inspizieren, Types anpassen

Fehler: "Row Level Security policy violation"
Ursache: Supabase RLS erlaubt keinen Zugriff
Lösung: RLS Policies in Supabase Dashboard prüfen

Fehler: "CORS error"
Ursache: API-Call direkt vom Browser, nicht über Edge Function
Lösung: API-Call in Supabase Edge Function auslagern

Fehler: "Rate limit exceeded"
Ursache: Zu viele API-Football Anfragen
Lösung: Caching implementieren, Anfragen bündeln
```

---

## 13. Deployment-Prozess

### Automatisches Deployment via Vercel

```
1. Developer Agent commitet auf Feature-Branch
   git checkout -b feature/[feature-name]
   git add .
   git commit -m "feat: [beschreibung]"
   git push origin feature/[feature-name]

2. Nach UX-Freigabe: Merge in main
   git checkout main
   git merge feature/[feature-name]
   git push origin main

3. Vercel deployed automatisch innerhalb von ~60 Sekunden

4. DEPLOY_LOG.md aktualisieren:
```

**Format DEPLOY_LOG.md:**

```markdown
# Deploy Log

## [Datum] – [Feature-Name]
**Branch:** feature/[name]
**Deployed:** [Zeitstempel]
**URL:** https://fantrip.vercel.app
**Status:** ✅ Live

### Was wurde deployed
[Kurze Beschreibung]

### Bekannte offene Punkte
[Was noch verbessert werden kann]
```

### Umgebungsvariablen

```bash
# .env.local (niemals in Git committen!)
VITE_SUPABASE_URL=https://[projekt-id].supabase.co
VITE_SUPABASE_ANON_KEY=[anon-key]
VITE_API_FOOTBALL_KEY=[api-key]
VITE_BOOKING_AFFILIATE_ID=[affiliate-id]
VITE_SENTRY_DSN=[sentry-dsn]
```

---

## 14. Verbotene Aktionen

Folgende Aktionen sind für alle Agenten absolut verboten:

```
❌ API-Keys oder Passwörter in Code schreiben
❌ Direkt auf main Branch pushen ohne Review
❌ TASK.md verändern (außer Product Agent)
❌ Produktionsdatenbank direkt manipulieren
❌ Nutzerdaten loggen oder speichern die nicht nötig sind
❌ External APIs ohne Rate-Limiting aufrufen
❌ TypeScript any-Types verwenden
❌ Fehler stillschweigend ignorieren (immer loggen)
❌ Mehr als eine Aufgabe gleichzeitig implementieren
❌ Code deployen ohne QA + Review + UX Freigabe
❌ Abhängigkeiten installieren ohne Begründung in PROGRESS.md
```

---

## 15. Erste Aufgaben – Sofort starten

### Schritt 0 – Claude Code installieren

Claude Code ist das einzige Entwicklungswerkzeug das du brauchst. Kein Editor, kein Cursor, nichts anderes.

```powershell
# Node.js 20 LTS installieren (falls noch nicht vorhanden)
# Download: https://nodejs.org

# Claude Code global installieren
npm install -g @anthropic-ai/claude-code

# Prüfen ob Installation geklappt hat
claude --version
```

**Claude Code einloggen:**

```powershell
claude
# Beim ersten Start wirst du nach deinem Anthropic Account gefragt
# Logge dich mit deinen claude.ai Zugangsdaten ein
```

**Wie du Claude Code bedienst:**

```powershell
# Projektordner öffnen und Claude Code starten
cd C:\Projekte\fantrip
claude

# Jetzt kannst du in normalem Deutsch schreiben:
# "Erstelle eine neue Datei src/pages/HomePage.tsx mit einem einfachen Layout"
# "Führe npm run test aus und zeige mir die Ergebnisse"
# "Lies die Datei agents/TASK.md und erkläre mir was als nächstes zu tun ist"
# "Commite alle Änderungen mit der Message feat: Stadtsuche implementiert"

# Claude Code beendet sich mit:
exit
# oder Ctrl+C
```

> **Wichtig:** Claude Code hat Zugriff auf alle Dateien in deinem Projektordner.
> Es kann Dateien lesen, schreiben, umbenennen und löschen sowie beliebige
> Powershell-Befehle ausführen. Starte es immer im richtigen Projektordner.

---

### Schritt 1 – Projekt initialisieren

Führe folgende Befehle in Powershell aus:

```powershell
# Neues React-Projekt erstellen
npm create vite@latest fantrip -- --template react-ts
cd fantrip

# Abhängigkeiten installieren
npm install

# Tailwind installieren
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Supabase Client installieren
npm install @supabase/supabase-js

# Router und State Management
npm install react-router-dom zustand @tanstack/react-query

# Karte
npm install leaflet react-leaflet
npm install -D @types/leaflet

# HTTP Client
npm install axios

# Testing
npm install -D vitest @vitest/ui playwright
```

### Schritt 2 – GitHub Repository erstellen

```powershell
git init
git add .
git commit -m "initial: Projekt-Setup"
# Erstelle Repository auf github.com/neu
git remote add origin https://github.com/[dein-username]/fantrip.git
git push -u origin main
```

### Schritt 3 – Supabase Projekt erstellen

1. Gehe zu supabase.com und erstelle neues Projekt
2. Kopiere `Project URL` und `anon key` in `.env.local`
3. Führe das Datenbank-Schema aus Abschnitt 7 im SQL Editor aus

### Schritt 4 – Vercel verbinden

1. Gehe zu vercel.com
2. "Import Git Repository" → dein GitHub Repo auswählen
3. Umgebungsvariablen aus `.env.local` in Vercel eintragen
4. Deploy

### Schritt 5 – Ersten Agenten starten

Sobald die Infrastruktur steht, startest du alles über Claude Code in Powershell:

```powershell
cd C:\Projekte\fantrip
claude
```

Dann diesen Prompt eingeben:

```
Lies die Datei FANTRIP_AGENT_ANWEISUNGEN.md vollständig.
Du bist der Product Agent für das FanTrip Projekt.
Lies agents/DEPLOY_LOG.md um den aktuellen Stand zu verstehen.
Wähle die erste Aufgabe aus der Roadmap (Phase 1, beginne mit 1.1)
und schreibe eine vollständige detaillierte Aufgabenbeschreibung
in agents/TASK.md. Folge dabei exakt dem Format aus Abschnitt 4.1.
Bestätige wenn du fertig bist.
```

---

### Schritt 6 – Den kompletten Cycle einmal manuell durchlaufen

Beim ersten Mal startest du jeden Agenten einzeln um zu verstehen was passiert. Ab dem zweiten Cycle kannst du das beschleunigen.

**Cycle Schritt 1 – Product Agent:**
```powershell
claude
# Prompt: Product Agent starten (siehe oben Schritt 5)
# Warten bis TASK.md geschrieben wurde
exit
```

**Cycle Schritt 2 – Developer Agent:**
```powershell
claude
# Prompt:
# Lies FANTRIP_AGENT_ANWEISUNGEN.md und agents/TASK.md.
# Du bist der Developer Agent. Implementiere die Aufgabe vollständig,
# führe npm run check aus, dokumentiere in agents/PROGRESS.md
# und commite auf GitHub. Frage nicht nach – arbeite selbstständig.
exit
```

**Cycle Schritt 3 – QA Agent:**
```powershell
claude
# Prompt:
# Lies FANTRIP_AGENT_ANWEISUNGEN.md, agents/TASK.md und agents/PROGRESS.md.
# Du bist der QA Agent. Führe alle Tests aus und schreibe
# den vollständigen Bericht in agents/QA_REPORT.md.
exit
```

**Cycle Schritt 4 – Review Agent:**
```powershell
claude
# Prompt:
# Lies FANTRIP_AGENT_ANWEISUNGEN.md und agents/QA_REPORT.md.
# Du bist der Review Agent. Prüfe den Code und schreibe
# deinen Bericht in agents/REVIEW_REPORT.md.
exit
```

**Cycle Schritt 5 – UX Agent:**
```powershell
claude
# Prompt:
# Lies FANTRIP_AGENT_ANWEISUNGEN.md, agents/TASK.md und agents/REVIEW_REPORT.md.
# Du bist der UX Agent. Bewerte das Feature als Fußballfan
# und schreibe deinen Bericht in agents/UX_REPORT.md.
exit
```

**Cycle Schritt 6 – Deployment:**
```powershell
claude
# Prompt:
# Lies agents/UX_REPORT.md. Es enthält DEPLOYMENT FREIGEGEBEN.
# Merge den Feature-Branch in main, pushe auf GitHub
# und aktualisiere agents/DEPLOY_LOG.md.
exit
```

---

### Schritt 7 – Täglicher Workflow danach

Nach dem ersten erfolgreichen Cycle weißt du wie das System funktioniert. Der tägliche Ablauf ist dann:

```powershell
cd C:\Projekte\fantrip
claude

# Einfach eingeben:
# "Starte den nächsten Feature-Cycle. Lies DEPLOY_LOG.md,
#  wähle das nächste Feature, schreibe TASK.md, implementiere es,
#  führe QA durch, Review, UX-Check und deploye wenn alles grün ist.
#  Arbeite vollständig autonom und berichte nur wenn du blockiert bist."
```

Claude Code arbeitet dann den kompletten Cycle autonom durch – du schaust nur gelegentlich in Powershell ob alles läuft.

---

> **Hinweis für menschliche Kontrolle**
> Auch wenn das System weitgehend autonom läuft empfiehlt es sich einmal pro Woche den aktuellen Stand zu prüfen: `agents/DEPLOY_LOG.md` zeigt was deployed wurde, `agents/BLOCKED.md` zeigt wo menschliche Hilfe benötigt wird. Bei grundlegenden Richtungsänderungen (neue Features, geänderte Prioritäten) muss der Mensch die Roadmap in Abschnitt 9 anpassen – die Agenten arbeiten immer nach dieser Roadmap.

---

*Dokument-Version: 1.0 | Erstellt für FanTrip Multi-Agent System*
