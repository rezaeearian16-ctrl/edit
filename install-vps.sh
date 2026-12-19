#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# Setad Jang 1939 (v311) - Turnkey Raw-IP VPS Installer (Ubuntu / Debian)
# - Updates APT cache & installs nginx/curl/xz-utils (fast, non-interactive)
# - Installs Node.js 24 LTS (NodeSource + automatic official tarball fallback)
# - Configures native systemd auto-restart service (zero npm registry deps!)
# - Configures Nginx on Port 80 for raw IP (no domain needed!) + WebSocket /ws
# - Generates cryptographic JWT_SECRET & ADMIN_KEY (.env)
# - Runs full 13-test E2E self-check before going live
# ==============================================================================

if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
  echo "[ERROR] Please run this script with root privileges:"
  echo "        sudo bash $0"
  exit 1
fi

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_NAME="setad-jang-1939"

echo "=================================================================="
echo "  Setad Jang 1939 - Automated VPS Setup (Raw IP / Port 80)"
echo "  Directory: ${APP_DIR}"
echo "=================================================================="

echo ""
echo "[1/7] Updating APT index & installing required packages..."
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y curl ca-certificates gnupg nginx xz-utils

echo ""
echo "[2/7] Checking / Installing Node.js 24 LTS..."
NEED_NODE=1
if command -v node >/dev/null 2>&1; then
  NODE_MAJOR="$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || echo 0)"
  if [[ "${NODE_MAJOR}" -ge 22 ]] && node -e "require('node:sqlite')" >/dev/null 2>&1; then
    echo "      Compatible Node.js already installed: $(node -v) (node:sqlite OK)"
    NEED_NODE=0
  else
    echo "      Existing Node.js ($(node -v)) lacks native node:sqlite; upgrading to Node.js 24 LTS..."
  fi
fi

if [[ "${NEED_NODE}" -eq 1 ]]; then
  echo "      Attempting NodeSource Node.js 24 install..."
  if curl -fsSL --connect-timeout 15 --max-time 60 https://deb.nodesource.com/setup_24.x | bash - && apt-get install -y nodejs; then
    echo "      Installed Node.js via NodeSource: $(node -v)"
  else
    echo "      NodeSource unavailable; falling back to official Node.js 24 binary tarball..."
    UNAME_ARCH="$(uname -m)"
    case "${UNAME_ARCH}" in
      x86_64|amd64) NODE_ARCH="x64" ;;
      aarch64|arm64) NODE_ARCH="arm64" ;;
      *) echo "[ERROR] Unsupported CPU architecture: ${UNAME_ARCH}"; exit 1 ;;
    esac
    NODE_VER="v24.14.0"
    NODE_TAR="/tmp/node-${NODE_VER}-linux-${NODE_ARCH}.tar.xz"
    curl -fSL --connect-timeout 20 --max-time 180 \
      "https://nodejs.org/dist/${NODE_VER}/node-${NODE_VER}-linux-${NODE_ARCH}.tar.xz" \
      -o "${NODE_TAR}"
    tar -xJf "${NODE_TAR}" -C /usr/local --strip-components=1
    rm -f "${NODE_TAR}"
    hash -r
  fi
fi

NODE_BIN="$(command -v node)"
echo "      Active Node.js: $(${NODE_BIN} -v) at ${NODE_BIN}"
"${NODE_BIN}" -e "require('node:sqlite'); console.log('      node:sqlite check: OK')"

echo ""
echo "[3/7] Configuring .env production secrets..."
cd "${APP_DIR}"
mkdir -p "${APP_DIR}/data"
if [[ ! -f "${APP_DIR}/.env" ]]; then
  GEN_JWT="$("${NODE_BIN}" -e "console.log(require('crypto').randomBytes(32).toString('hex'))")"
  GEN_ADMIN="$("${NODE_BIN}" -e "console.log(require('crypto').randomBytes(16).toString('hex'))")"
  cat > "${APP_DIR}/.env" <<EOF
PORT=3000
HOST=127.0.0.1
NODE_ENV=production
JWT_SECRET=${GEN_JWT}
ADMIN_KEY=${GEN_ADMIN}
DB_PATH=./data/setad1939.sqlite
ALLOWED_ORIGINS=*
ALLOW_DEMO_OTP=false
GOOGLE_CLIENT_ID=
RATE_LIMIT_RPM=180
MAX_SAVE_BYTES=2097152
EOF
  chmod 600 "${APP_DIR}/.env"
  echo "      Generated fresh .env with strong cryptographic JWT_SECRET and ADMIN_KEY."
else
  echo "      Existing .env preserved (not overwritten)."
fi

echo ""
echo "[4/7] Running backend E2E verification suite (13 tests)..."
"${NODE_BIN}" "${APP_DIR}/test/backend.test.js"

echo ""
echo "[5/7] Configuring Nginx reverse proxy for Raw IP (Port 80 + WebSocket /ws)..."
cat > /etc/nginx/sites-available/${APP_NAME} <<'NGINX'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;

    client_max_body_size 10M;

    # Gzip compression for modular CSS, JS, JSON, and SVG directly from VPS SSD
    gzip on;
    gzip_vary on;
    gzip_comp_level 6;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/javascript application/json image/svg+xml;

    # Direct SSD static asset delivery (zero Node.js CPU overhead for CSS, JS, MAP_DATA, fonts & all 456+ cached WebP images!)
    location /assets/ {
        alias /opt/setad-jang-1939-server/public/assets/;
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
        access_log off;
    }

    # Real-time WebSocket endpoint (/ws)
    location /ws {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 86400;
        proxy_send_timeout 86400;
    }

    # Game HTML + REST API
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_buffering off;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 120;
    }
}
NGINX

rm -f /etc/nginx/sites-enabled/default /etc/nginx/sites-enabled/setad-jang
for f in /etc/nginx/sites-enabled/*; do
  [[ -e "$f" ]] || continue
  [[ "$(basename "$f")" == "${APP_NAME}" ]] && continue
  if grep -Eq 'server_name[[:space:]]+_|default_server' "$f" 2>/dev/null; then
    echo "      Disabling conflicting Nginx site symlink: $f (original preserved in sites-available)"
    rm -f "$f"
  fi
done
ln -sf /etc/nginx/sites-available/${APP_NAME} /etc/nginx/sites-enabled/${APP_NAME}
nginx -t
systemctl enable nginx >/dev/null 2>&1 || true
systemctl restart nginx

echo ""
echo "[6/7] Checking firewall (UFW) rules safely..."
if command -v ufw >/dev/null 2>&1 && ufw status | grep -q "Status: active"; then
  ufw allow OpenSSH >/dev/null 2>&1 || true
  ufw allow 80/tcp >/dev/null 2>&1 || true
  ufw allow 443/tcp >/dev/null 2>&1 || true
  echo "      UFW active: ensured SSH, HTTP (80), and HTTPS (443) are allowed."
else
  echo "      UFW is not active (skipped)."
fi

echo ""
echo "[7/7] Installing & starting native systemd service (${APP_NAME}.service)..."
if command -v pm2 >/dev/null 2>&1; then
  pm2 delete "${APP_NAME}" >/dev/null 2>&1 || true
fi

cat > /etc/systemd/system/${APP_NAME}.service <<EOF
[Unit]
Description=Setad Jang 1939 Game Server (v311)
After=network.target

[Service]
Type=simple
WorkingDirectory=${APP_DIR}
ExecStart=${NODE_BIN} ${APP_DIR}/server.js
Restart=always
RestartSec=3
Environment=NODE_ENV=production
LimitNOFILE=65536

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable ${APP_NAME}
systemctl restart ${APP_NAME}

sleep 2
echo ""
echo "Verifying live HTTP health check through Nginx (port 80)..."
HEALTH_OUT="$(curl -fsS http://127.0.0.1/api/health)"
echo "      Health response: ${HEALTH_OUT}"
curl -fsS --compressed http://127.0.0.1/ | grep -q "v349"
curl -fsS --compressed http://127.0.0.1/lobby.html | grep -q "v349"
curl -fsSI http://127.0.0.1/assets/game.css >/dev/null
curl -fsSI http://127.0.0.1/assets/game.js >/dev/null
echo "      Live modular check: index.html + lobby.html + /assets/game.{css,js} v349 OK"

PRIMARY_IP="$(hostname -I | awk '{print $1}')"
PUBLIC_IP="${PRIMARY_IP}"
if [[ "${PRIMARY_IP}" =~ ^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[0-1])\.) ]]; then
  PUBLIC_IP="$(curl -fsS --max-time 4 https://api.ipify.org 2>/dev/null || echo "${PRIMARY_IP}")"
fi
ADMIN_KEY_VAL="$(grep '^ADMIN_KEY=' "${APP_DIR}/.env" | head -n1 | cut -d= -f2-)"

echo ""
echo "=================================================================="
echo "  SUCCESS! Setad Jang 1939 is LIVE on your VPS!"
echo "------------------------------------------------------------------"
echo "  Game URL   : http://${PUBLIC_IP}/"
echo "  API Health : http://${PUBLIC_IP}/api/health"
echo "  WebSocket  : ws://${PUBLIC_IP}/ws"
echo "  Admin Key  : ${ADMIN_KEY_VAL}"
echo "------------------------------------------------------------------"
echo "  Service commands:"
echo "    systemctl status ${APP_NAME}"
echo "    journalctl -u ${APP_NAME} -f"
echo "    systemctl restart ${APP_NAME}"
echo "=================================================================="
