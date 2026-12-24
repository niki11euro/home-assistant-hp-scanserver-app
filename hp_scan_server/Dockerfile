FROM debian:bookworm-slim
ARG DEBIAN_FRONTEND=noninteractive
RUN set -eu; \
    apt-get update; \
    apt-get install -y --no-install-recommends ca-certificates curl tini nodejs sane-utils libsane-hpaio hplip-data imagemagick tesseract-ocr tesseract-ocr-deu tesseract-ocr-eng; \
    curl --proto '=https' --proto-redir '=https' -fsSL --retry 3 https://github.com/sbs20/scanservjs/releases/download/v3.0.3/scanservjs_3.0.3-1_all.deb -o /tmp/scan.deb; \
    echo 'a722d61c3202b286e3eea7f2c37a01bf55528af0e2e20780a72ac610248c66ef  /tmp/scan.deb' | sha256sum -c -; \
    dpkg-deb -x /tmp/scan.deb /tmp/scan; \
    mv /tmp/scan/usr/lib/scanservjs /opt/scanservjs; \
    test -f /opt/scanservjs/server/server.js; \
    test -f /usr/share/hplip/data/models/models.dat; \
    test -n "$(find /usr/lib -name libsane-hpaio.so.1 -print -quit)"; \
    mkdir -p /etc/scanservjs /opt/hp-sane; \
    echo hpaio > /opt/hp-sane/dll.conf; \
    useradd --system --user-group --create-home --home-dir /var/lib/hp-scan scanworker; \
    rm -rf /tmp/scan /tmp/scan.deb /var/lib/apt/lists/*
RUN set -eu; apt-get update; apt-get install -y --no-install-recommends dbus; \
    rm -rf /var/lib/apt/lists/* /var/lib/dbus/machine-id
COPY start.cjs /opt/scanservjs/start.cjs
WORKDIR /opt/scanservjs
ENV SANE_CONFIG_DIR=/opt/hp-sane SCANIMAGE_LIST_IGNORE=1 NODE_ENV=production LOG_LEVEL=error OCR_LANG=deu+eng
# HA stops apps with SIGTERM. Treat that expected exit (128 + 15) as clean.
ENTRYPOINT ["/usr/bin/tini","-g","-e","143","--"]
CMD ["sh","-ec","ulimit -c 0; mkdir -p /run/dbus; dbus-uuidgen --ensure; dbus-daemon --system --fork --nopidfile; exec node start.cjs"]
