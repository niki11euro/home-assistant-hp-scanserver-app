'use strict';
const fs = require('node:fs');
const net = require('node:net');
const { spawnSync } = require('node:child_process');
const opts = JSON.parse(fs.readFileSync('/data/options.json', 'utf8'));
const id = opts.scanner_device_id;
const hp = typeof id === 'string' && /^hpaio:\/net\/[a-zA-Z0-9_.-]+\?ip=([0-9.]+)(?:&queue=false)?$/.exec(id);
if (!hp || !net.isIPv4(hp[1]) || !/^(?:10\.|192\.168\.|172\.(?:1[6-9]|2[0-9]|3[01])\.)/.test(hp[1])) {
  throw new Error('Private HPAIO-Netzwerkkennung des Scanners fehlt oder ist ungültig.');
}
// Only the application settings require root. Run the entire scanner stack unprivileged.
process.setgroups([]);
process.setgid('scanworker');
process.setuid('scanworker');
delete process.env.SUPERVISOR_TOKEN;
delete process.env.HASSIO_TOKEN;
process.env.HOME = '/var/lib/hp-scan';
process.env.DEVICES = id;
process.env.SCANSERV_BASE_PATH = process.env.HOME + '/';
process.umask(0o077);
// HPAIO sends a D-Bus event on scan completion. Check the private bus as the worker.
function checkBus() {
  const test = spawnSync('/usr/bin/dbus-send', ['--system', '--print-reply',
    '--dest=org.freedesktop.DBus', '/org/freedesktop/DBus', 'org.freedesktop.DBus.ListNames'],
    { timeout: 3000, encoding: 'utf8' });
  if (test.status !== 0 || !test.stdout.includes('org.freedesktop.DBus')) {
    console.error('Interner HP-Nachrichtendienst nicht erreichbar.');
    process.exit(1);
  }
}
checkBus();
console.log('Interner HP-Nachrichtendienst als Scanbenutzer geprüft.');
setInterval(checkBus, 60000).unref();
for (const dir of ['output', 'thumbnail', 'preview', 'temp']) {
  fs.mkdirSync(process.env.HOME + '/data/' + dir, { recursive: true });
}
// Query supported options only. Never submit or repeat a scan on startup.
const probe = spawnSync('/usr/bin/scanimage', ['-d', id, '-A'], { timeout: 10000, encoding: 'utf8' });
console.log(probe.status === 0 && probe.stdout.includes('--resolution')
  ? 'HP-Scanner antwortet auf die Abfrage der Geräteoptionen.'
  : 'HP-Scanner beim Start nicht erreichbar. Erneute Abfrage beim nächsten Zugriff.');
require('./server/server.js');
