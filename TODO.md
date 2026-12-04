# Martlsoft – To-do-Liste

Stand: 20.11.2026 · Diese Datei liegt in `C:\Users\marti\Documents\app.dev\Martlsoft-Website\TODO.md`
Erledigtes abhaken: `[ ]` → `[x]`. Oder einfach Claude sagen: „Schau in die To-do-Liste“.

---

## 1. Als Nächstes: Screenshots für alle Apps auf der Website

Auf jeder App-Seite gibt es einen Bereich „Screenshots“. Wo noch keine Bilder sind, steht dort „Screenshots folgen“.

| App | Auf der Website | Vorhanden, aber noch nicht eingebaut | To-do |
|---|---|---|---|
| **MaKi.DELTA** (Windows) | ✅ 3 Bilder (neu, hell, mit neuem Namen) | – | erledigt (21.11.2026) |
| **MaKi.WEATHER** (Windows-Download, bald Android) | ✅ 6 Bilder (2 PC, 4 Handy, Beispielorte ohne private Daten) | – | erledigt (25.11.2026), Version 1.0.11 (ohne RainViewer) |
| **MaKi.VOL** | ✅ 4 Bilder + neues Titelbild | ✅ neu: 4 DE + 3 ES in `MaKi.VOL\Veroeffentlichung\Bilder` | erledigt (21.11.2026) |
| **MaKi.SOUND** | ✅ 4 Bilder (Cover durch Platzhalter ersetzt) | ✅ 4 in `musicplayer\MaKi.SOUND\Veroeffentlichung\Bilder\Screenshots` | erledigt (21.11.2026) |
| **MaKi.TRANS** | ✅ 4 Bilder (Schlüssel/Verlauf nicht sichtbar) | ✅ 4 in `MaKi.TRANS\Veroeffentlichung\Bilder\Screenshots` | erledigt (21.11.2026) |
| **MaKi.SHOP** | ✅ 4 Bilder | – | erledigt (21.11.2026) |
| **MaKi.TODO** | ✅ 5 Bilder (Liste, Emoji, Wischen, Bearbeiten, Erledigt) + Symbol, Titelbild, Datenschutz | ✅ 5 in `MaKi.TODO\Veroeffentlichung\Bilder\Screenshots` | erledigt (21.11.2026) |
| **MaKi.FILES** | ✅ 5 Bilder (Ordner, Suchen/Filtern, Teilen, Sortieren, Details) + Symbol, Titelbild, Datenschutz | ✅ 5 in `MaKi.FILES\Veroeffentlichung\Bilder\Screenshots` (mit Beispiel-Ordner, keine privaten Dateien) | erledigt (21.11.2026) |
| **MaKi.TEXT** | ✅ 5 Bilder (Editor, Suchen & Ersetzen, Excel, PDF-Seiten, Start) + Symbol, Titelbild, Datenschutz | ✅ 5 in `MaKi.TEXT\Veroeffentlichung\Bilder\Screenshots` | erledigt (21.11.2026) |

- [x] MaKi.VOL: 7 neue Screenshots (DE + ES) mit Namen „MaKi.VOL“, Titelbild 1024×500 neu – im Explorer ersetzt, auf der Website eingebaut
- [x] MaKi.SOUND: 4 Screenshots (Player, Interpreten, Titelliste, Einstellungen) – Albumcover wegen Urheberrecht durch Platzhalter ersetzt
- [x] MaKi.TRANS: 4 Screenshots (Übersetzen, Menü, Anleitung, Über die App) – API-Schlüssel-Endung übermalt, kein Verlauf sichtbar
- [x] MaKi.DELTA: 3 Screenshots neu (Start, Beispiel Texte, Beispiel Tabelle) – vorher stand noch „MaKi-Delta“ drauf
- [x] MaKi.SOUND: Playlists zeigen in der App „0 Titel“ – behoben 21.11.2026 (Übersicht wurde vor dem Laden der Bibliothek berechnet; Import zusätzlich robuster). Playlist-Screenshot gemacht und eingebaut (5-Playlists.png, Website, Handy-Galerie „MaKi.SOUND“).
- [ ] Spanische Screenshots für MaKi.SOUND, MaKi.TRANS, MaKi.SHOP (für spanische Store-Einträge), falls gewünscht
- [x] MaKi.SHOP: 4 Screenshots (Liste mit Beispielartikeln, ☰-Menü, Anleitung, Über die App) – per USB vom Handy geholt und eingebaut (21.11.2026)
- [x] MaKi.SHOP 1.1 (mit ☰-Menü, Anleitung, Über die App) aufs Handy installiert (21.11.2026)
- [x] Alle Bilder in `img/screenshots/` legen und in `js/apps.js` bei `screenshots` eintragen (21.11.2026)
- [x] MaKi.FILES und MaKi.TEXT auf die Website (21.11.2026): beide „Bald bei Google Play“; MaKi.TEXT als „Erscheint bald“ ohne Bilder
- [x] MaKi.TEXT: Screenshots eingebaut (21.11.2026)
- [x] IONOS: Stand mit allen 8 Apps hochgeladen (21.11.2026, von dir gestartet)
- [x] Hochladen: GitHub und IONOS (21.11.2026, mit MaKi.TODO). IONOS-Upload geht jetzt nach `/martlsoft` (`IONOS-Hochladen.ps1` angepasst), SFTP-Passwort am 21.11. neu gesetzt
- [x] IONOS: Domain martlsoft.com mit dem Webspace `/martlsoft` verbunden, SSL Starter Wildcard (Sectigo, gültig bis 24.05.2027) installiert (25.11.2026). DNS-Sicherung vorher: `app.dev\DNS-Sicherung-martlsoft-2026-11-25.md`

**So machst du Screenshots am Handy:** Ein-/Aus-Taste und Leiser-Taste gleichzeitig kurz drücken. Die Bilder landen in der Galerie unter „Screenshots“. Schick sie dir per Mail oder Google Drive auf den PC, oder Claude erstellt sie im Emulator.

**Tipp:** Die gleichen Bilder kannst du auch für den Play Store verwenden (mind. 2, besser 4 pro App).

---

## 2. Google Play

- [ ] **Organisations-Konto statt 12 Tester** (25.11.2026): D-U-N-S beantragt ✅, martlsoft.com bei Google bestätigt ✅, Konto umwandeln (wartet auf D-U-N-S-Nummer) – Anleitung `maki-apps/GOOGLE-PLAY-ORGANISATION.md`
- [ ] MaKi.VOL: Prüfung durch Google abwarten (eingereicht am 19./20.11., meist 1–3 Tage)
- [ ] MaKi.SOUND einreichen (`.aab` liegt im Ordner `Veroeffentlichung`)
- [ ] MaKi.TRANS einreichen – vorher auf dem eigenen Handy testen (Android 15/16)
- [ ] MaKi.SHOP: `.aab` bauen und einreichen
- [ ] MaKi.TODO: Upload-Schlüssel anlegen, `.aab` bauen, Store-Eintrag schreiben und einreichen (Details in `MaKi.TODO\TODO.md`)
- [ ] **Geplant (wenn die erste App bei Google Play ist, ca. Anfang Dezember 2026):** Status-Schildchen auf den App-Karten farbig machen: **grün** = verfügbar (bei Google Play bzw. zum Download), **gelb** = noch nicht da („Bald bei Google Play“, „Erscheint bald“). Erst dann umsetzen, nicht vorher.
- [ ] Sobald eine App im Store ist: Play-Link in `js/apps.js` bei `play` eintragen und `status: "play"` setzen → auf der Website erscheint dann der Knopf „Bei Google Play laden“
- [ ] Datenschutz-Link im Play Store: `https://martlsoft.com/datenschutz.html#<app-id>`

## 3. Sicherheit

- [ ] Bei **jeder** App den Ordner `signing` auf USB-Stick **und** in die Cloud kopieren (ohne diese Schlüssel keine Updates möglich!)

## 4. Website

- [x] martlsoft.com bei IONOS eingerichtet und online
- [x] SSL geprüft (21.11.2026): gültiges Let's-Encrypt-Zertifikat für martlsoft.com bis 18.02.2027 (verlängert sich automatisch) – galt für GitHub Pages; seit 25.11.2026 IONOS-Zertifikat, siehe oben
- [x] Abschnitt „Martlsoft unterstützen“ mit PayPal-Link (nur normaler Link, kein PayPal-Script), Fußzeilen-Link „Unterstützen“, Datenschutz Abschnitt 6 (24.11.2026, auf GitHub und IONOS)
- [x] GitHub Pages abgeschaltet (Unpublish + Quelle „None“, 25.11.2026). Das Repository bleibt die Quelle, martlsoft.com kommt nur noch von IONOS – Änderungen also immer per IONOS-Paket hochladen

## 4a. Download-Kontrolle und Schutz (Stufe 1, umgesetzt am 25.11.2026)

Auftrag: `app.dev\251126.todo.claude-code-auftrag-martlsoft-downloads.md`

- [x] `download.php` + `inc/martlsoft.php`: zählt App, Version, Paket (setup/zip) und Tag – keine IP, keine Cookies. Whitelist = `version.json`, Dateisperre (flock), kein Path-Traversal. Alte Links `downloads/<app>/<datei>` leitet die `.htaccess` auf `download.php` um, die Dateien sind direkt nicht mehr abrufbar. Zählerstand liegt auf dem Webspace in `/martlsoft/daten/downloads.json` (nicht im Paket, wird beim Hochladen nicht überschrieben)
- [x] `stats.php`: passwortgeschützte Übersicht (heute, Monat, gesamt; pro Monat und App; pro Version und Paket)
- [x] `Pruefsummen-erstellen.ps1`: nach jedem neuen Release ausführen – schreibt `SHA256.txt`, `version.json` und trägt Version, Dateinamen, Größe und SHA-256 in `js/apps.js` ein. Prüfsumme steht jetzt sichtbar unter dem Download-Knopf
- [x] Lizenzbedingungen (Entwurf): `lizenz.html` + `LIZENZ.txt` in Setup (muss bestätigt werden) und ZIP, Fußzeilen-Link „Lizenz“
- [x] Update-Prüfung in MaKi.DELTA 1.1 und MaKi.WEATHER 1.0.12 (fragt beim ersten Start, abschaltbar, liest `version.json`); neue Releases liegen in `downloads/`
- [x] Datenschutz: Download-Zähler (nur IONOS-Fassung) und Update-Prüfung bei beiden Apps ergänzt
- [x] GitHub gepusht (25.11.2026): martlsoft.com liefert `version.json` (mit CORS), `lizenz.html` und die neuen Downloads DELTA 1.1 / WEATHER 1.0.12
- [x] **IONOS hochladen:** `IONOS-Paket-erstellen.ps1`, dann `..\IONOS-Hochladen.ps1` (SFTP-Passwort selbst eintippen) ✅ 25.11.2026. Danach kam 403 („unable to read htaccess“): mit `app.dev\IONOS-Rechte-reparieren.ps1` die Rechte gesetzt (Ordner 755, Dateien 644). Bei neuen Dateien nach dem Hochladen ggf. wieder ausführen
- [x] **Statistik-Passwort setzen:** `app.dev\Statistik-Passwort-setzen.ps1` ausführen – liegt bewusst außerhalb des öffentlichen Repos, neben `IONOS-Hochladen.ps1` (Passwort selbst eintippen, danach das SFTP-Passwort) ✅ 25.11.2026
- [x] **Auf IONOS getestet** (25.11.2026): Downloads Setup + ZIP (SHA-256 stimmt), alte Links leiten weiter, falsche App/Pfad → 404, `daten/` und `inc/` gesperrt, `version.json` mit CORS, http und www leiten auf https://martlsoft.com um, Mail-Einträge unverändert. Statistik: `https://martlsoft.com/stats.php`
- [ ] Lizenzbedingungen rechtlich prüfen lassen, danach „Entwurf“ aus `lizenz.html` und `LIZENZ.txt` entfernen
- [ ] **Etwa Mai 2027:** Anschrift auf Estweg 6, 86872 Scherstetten umstellen (Entscheidung 25.11.2026: bis dahin bleibt Nußbaumstr. 3, Schwabmünchen – passt zu Gewerbe-Anmeldung und D-U-N-S). Dann zusammen ändern: Gewerbe, D&B/D-U-N-S, Google Play, Impressum, Datenschutz, Startseite („Martin aus …“, Fußzeile), MaKi.DELTA-Menü (neue Version bauen)
- Später (Stufe 2+): Code-Signatur (Zertifikat oder Microsoft Store), kostenlose Lizenz mit E-Mail über Lemon Squeezy/Gumroad/Payhip, R8/Obfuskation bei Android-Release-Builds, Marke „Martlsoft“ beim DPMA

## 4c. Play-Links (30.11.2026)

- [x] MaKi.VOL und MaKi.LUPE: `status: "play"` mit Play-Link; Status-Schildchen grün (verfügbar) / gelb (noch nicht da)
- [x] IONOS hochgeladen und live geprüft (30.11.2026 mittags)
- [ ] MaKi.SOUND und MaKi.QUIZ sind bei Google Play online: Links, Texte (alle Sprachen), Google-Play-Knopf bei QUIZ und `VERSION` 11 am 04.12.2026 lokal eingetragen und in der Vorschau geprüft – **noch nicht auf GitHub/IONOS**

## 4b. MaKi.LUPE auf der Webseite (30.11.2026)

- [x] 30.11.2026: App-Eintrag `maki-lupe` (Status „bald“) mit Symbol, 4 Screenshots, Texten in allen
      Website-Sprachen und Datenschutz-Abschnitt `datenschutz.html#maki-lupe`; `VERSION` 9 / `?v=9`; auf GitHub gepusht
- [x] **IONOS hochgeladen** (30.11.2026, live geprüft: App-Eintrag, Bilder, Datenschutz)
- [ ] Datenschutz-Abschnitt gegenlesen
- [x] 30.11.2026: MaKi.LUPE bei Google Play zur Prüfung eingereicht
- [x] 30.11.2026: freigegeben; `status: "play"` mit Link, Version 10, auf IONOS live

## 5. Später / Ideen

- [ ] Pro-Version (Freemium): Basis bleibt kostenlos, neue Extras gegen 1 €/Monat bzw. 10 €/Jahr. Am besten zuerst beim MaKi.TRANS (Übersetzen ohne eigenen Schlüssel). Vorher: Zahlungsprofil in der Play Console, Gewerbe/Steuer klären, Texte und Datenschutz anpassen.
