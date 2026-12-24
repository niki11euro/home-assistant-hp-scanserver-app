# HP Scanserver für Home Assistant

Die App stellt einen HP-Netzwerkscanner über [scanservjs](https://github.com/sbs20/scanservjs) für andere Home-Assistant-Apps bereit. Sie enthält den HPAIO-Treiber und prüft beim Start die Verbindung zum Scanner. Dabei wird kein Scan ausgelöst.

## Installation

1. In Home Assistant unter **Einstellungen → Apps → App-Store → ⋮ → Repositories** dieses Repository hinzufügen.

   `https://github.com/niki11euro/home-assistant-hp-scanserver-app`

2. **HP Scanserver** installieren und unter **Konfiguration** die HPAIO-Gerätekennung eintragen. Das Feld ist bei der Installation leer.
3. Die App starten und die Geräteabfrage im Protokoll prüfen. Für den Dauerbetrieb **Beim Booten starten** und **Watchdog** einschalten.
4. Die aufrufenden Apps mit dem Hostnamen aus der Info-Seite des Scanservers und Port `8080` verbinden. Hinweise zum Wechsel von einer lokalen Installation stehen in der [Anleitung](hp_scan_server/DOCS.md).

## Betrieb und Datenschutz

Unterstützt werden `aarch64` und `amd64` mit einem über HPAIO erreichbaren HP-Netzwerkscanner. Die Schaltflächen am Drucker, die Archivierung und der Versand an externe Dienste liegen bei den aufrufenden Apps.

Die Scan-API hat keine eigene Anmeldung. Sie bleibt im internen App-Netz und hat keinen freigegebenen Host-Port. Nur zusammen mit vertrauenswürdigen Apps betreiben. Keine Scans, echten Gerätekennungen, Protokolle oder Zugangsdaten in GitHub-Issues veröffentlichen.

## Updates

Die Versionsnummer in [config.yaml](hp_scan_server/config.yaml) bestimmt die angebotene App-Version. Nach einer Erhöhung auf `main` erscheint die neue Version beim nächsten Abgleich im Home-Assistant-App-Store. Die [Änderungen](hp_scan_server/CHANGELOG.md) stehen im Changelog.
