# HP Scanserver

## Scanner verbinden

Eine HPAIO-Gerätekennung hat die Form `hpaio:/net/<Modell>?ip=<private-IPv4-Adresse>`. Die optional angehängte Angabe `&queue=false` wird unterstützt. Die vollständige Kennung aus der bisherigen Konfiguration oder aus der Geräteausgabe von `scanimage -L` übernehmen. Keine Zugangsdaten eintragen.

Die Gerätekennung muss mit der in den aufrufenden Apps übereinstimmen. Bei einer geänderten Druckeradresse alle betreffenden Apps gemeinsam anpassen.

## Bestehende Installation umstellen

1. Laufende Scans abschließen und die bisherige Konfiguration sichern.
2. Die App aus dem GitHub-Repository installieren, die Kennung übernehmen und starten.
3. In den aufrufenden Apps die interne Adresse auf `http://<App-Hostname>:8080` umstellen. Den tatsächlichen Hostnamen der neuen App auf ihrer Info-Seite ablesen. Ein Wechsel der Quelle kann den Hostnamen ändern.
4. Aus dem internen App-Netz per `GET /api/v1/context` prüfen, ob genau der gewünschte Scanner mit den benötigten Einstellungen erscheint. Diese Abfrage liest Geräteoptionen.
5. Die bisherige Instanz erst nach der Prüfung entfernen. Für die automatischen Starts und die Überwachung die entsprechenden Schalter der neuen App aktivieren.

## Sicherheit und Wartung

Die HTTP-Schnittstelle im App-Netz hat keine Authentifizierung. Keinen externen Port oder öffentlichen Proxy dafür einrichten. Andere Apps im selben Netz können auf sie zugreifen. Temporäre Arbeitsdateien im Container sind kein Archiv. Dokumente vor einem Update oder Neustart über die aufrufende App sichern.

Der Build prüft die SHA-256-Prüfsumme von [scanservjs 3.0.3](https://github.com/sbs20/scanservjs/releases/tag/v3.0.3). Die Treiber werden beim Erstellen des Images installiert. Beim Start sind keine Paketdownloads nötig. Ein eigener D-Bus-Dienst im Container unterstützt den HP-Treiber.
