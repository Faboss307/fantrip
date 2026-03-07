# Task: 1.1 Projekt-Setup
**Erstellt:** 2026-03-08
**Priorität:** Hoch
**Geschätzte Komplexität:** Mittel
**Abhängigkeiten:** Keine

## Beschreibung

Initialisiere das FanTrip-Projekt vollständig. Das Projekt wird direkt im Ordner `D:\Projekte\FanTrip` aufgesetzt (kein Unterordner). Erstelle alle Konfigurationsdateien, installiere alle Abhängigkeiten und stelle sicher dass `npm run dev` läuft.

## Akzeptanzkriterien

- [ ] Vite + React 18 + TypeScript Projekt laeuft (`npm run dev` startet ohne Fehler)
- [ ] Tailwind CSS ist konfiguriert und funktioniert (Test: eine Komponente mit Tailwind-Klassen rendert korrekt)
- [ ] Supabase Client ist installiert und konfiguriert (`src/services/supabase.ts` existiert)
- [ ] React Router v6 ist installiert
- [ ] Zustand und React Query sind installiert
- [ ] Leaflet + react-leaflet sind installiert
- [ ] Axios ist installiert
- [ ] Vitest ist konfiguriert (`npm run test` laeuft durch)
- [ ] ESLint ist konfiguriert (`npm run lint` laeuft ohne Fehler)
- [ ] TypeScript Strict Mode ist aktiviert (keine `any`-Types erlaubt)
- [ ] `.env.example` Datei existiert mit allen benoetigten Variablen
- [ ] Ordnerstruktur gemaess Abschnitt 6 ist angelegt (src/components, src/pages, src/hooks, src/services, src/store, src/types, src/utils, agents/)
- [ ] `npm run check` (lint + typecheck + test) laeuft durch

## Technische Hinweise

- Node.js befindet sich unter `C:\Program Files\nodejs\`
- Projekt-Root ist `D:\Projekte\FanTrip` (nicht ein Unterordner)
- Paketmanager: npm
- Vite Template: `react-ts`
- Tailwind v3 verwenden (v4 hat anderen Setup-Prozess)
- tsconfig.json: `strict: true`, `noImplicitAny: true`
- `.env.local` kommt NICHT in Git (in .gitignore eintragen)

## Was NICHT gebaut werden soll

- Kein echtes Supabase-Projekt (nur Client-Setup mit Platzhalter-Credentials)
- Keine echte API-Football Integration (nur Service-Datei mit Typen)
- Keine UI-Seiten (nur leere Placeholder-Komponenten fuer die Routen)
- Kein GitHub Repository (nur lokaler Git-Init)
