param(
    [Parameter(Mandatory = $true)]
    [string]$ServerIp,

    [string]$User = "root",

    [int]$Port = 22,

    [switch]$CleanOld
)

$ErrorActionPreference = "Stop"

foreach ($tool in @("scp", "ssh", "tar")) {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
        Write-Error "Required Windows tool '$tool' was not found. Please ensure OpenSSH Client and Windows tar are available."
        exit 1
    }
}

$ServerDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$TempStage = Join-Path $env:TEMP ("setad_stage_" + [guid]::NewGuid().ToString("N"))
$TempTar   = Join-Path $env:TEMP ("setad-jang-1939-server-" + [guid]::NewGuid().ToString("N") + ".tar.gz")

Write-Host "==============================================================" -ForegroundColor Cyan
Write-Host "  Setad Jang 1939 - One-Click Upload & Install to VPS" -ForegroundColor Cyan
Write-Host "  Target: $User@$ServerIp (SSH Port $Port)" -ForegroundColor Yellow
if ($CleanOld) {
    Write-Host "  Mode  : CLEAN WIPE of old version + FRESH v311 install" -ForegroundColor Red
}
Write-Host "==============================================================" -ForegroundColor Cyan

try {
    Write-Host "`n[1/3] Preparing clean POSIX .tar.gz bundle (excluding local data & .env)..." -ForegroundColor Green
    New-Item -ItemType Directory -Path $TempStage | Out-Null
    $excludeNames = @("data", ".env", "upload-to-vps.ps1", "update-game-on-vps.ps1")
    Get-ChildItem -Path $ServerDir | Where-Object { $excludeNames -notcontains $_.Name } | ForEach-Object {
        Copy-Item -Path $_.FullName -Destination $TempStage -Recurse -Force
    }

    & tar -czf $TempTar -C $TempStage .
    if ($LASTEXITCODE -ne 0) { throw "tar compression failed with exit code $LASTEXITCODE." }
    $tarMb = [math]::Round((Get-Item $TempTar).Length / 1MB, 2)
    Write-Host "      Package ready: $tarMb MB (POSIX paths)"

    Write-Host "`n[2/3] Uploading bundle to VPS (enter your VPS SSH password when prompted)..." -ForegroundColor Green
    & scp -P $Port $TempTar "${User}@${ServerIp}:/tmp/setad-jang-1939-server.tar.gz"
    if ($LASTEXITCODE -ne 0) { throw "SCP upload failed with exit code $LASTEXITCODE." }

    $cleanBlock = ""
    if ($CleanOld) {
        $cleanBlock = @'
echo "=================================================================="
echo "  [CLEANUP] Removing all traces of previous Setad Jang install..."
echo "=================================================================="
if command -v pm2 >/dev/null 2>&1; then
  sudo pm2 delete all >/dev/null 2>&1 || true
  sudo pm2 save --force >/dev/null 2>&1 || true
fi
for unit in /etc/systemd/system/setad*.service; do
  [ -e "$unit" ] || continue
  uname="$(basename "$unit")"
  echo "  - Stopping & removing old service: $uname"
  sudo systemctl stop "$uname" >/dev/null 2>&1 || true
  sudo systemctl disable "$uname" >/dev/null 2>&1 || true
  sudo rm -f "$unit"
done
sudo systemctl daemon-reload >/dev/null 2>&1 || true
if command -v fuser >/dev/null 2>&1; then
  sudo fuser -k 3000/tcp >/dev/null 2>&1 || true
fi
for cfg in /etc/nginx/sites-available/setad* /etc/nginx/sites-enabled/setad*; do
  [ -e "$cfg" ] || continue
  oldroot="$(grep -Eo 'root[[:space:]]+[^;]+' "$cfg" 2>/dev/null | awk '{print $2}' | head -n1 || true)"
  if [ -n "$oldroot" ] && [ "$oldroot" != "/" ] && [ "$oldroot" != "/var" ] && [ "$oldroot" != "/var/www" ] && [ "$oldroot" != "/var/www/html" ] && [ "$oldroot" != "/opt" ]; then
    echo "  - Removing old Nginx web root: $oldroot"
    sudo rm -rf "$oldroot"
  fi
  echo "  - Removing old Nginx config: $cfg"
  sudo rm -f "$cfg"
done
sudo rm -f /etc/nginx/sites-enabled/default
for olddir in /opt/setad-jang* /var/www/setad-jang* /root/setad-jang* /srv/setad-jang* /var/www/html/setad*; do
  [ -e "$olddir" ] || continue
  echo "  - Removing old directory/file: $olddir"
  sudo rm -rf "$olddir"
done
if [ -f /var/www/html/index.html ] && grep -Eqi 'setad|ستاد جنگ' /var/www/html/index.html 2>/dev/null; then
  echo "  - Removing old /var/www/html/index.html"
  sudo rm -f /var/www/html/index.html
fi
echo "  [CLEANUP DONE]"
'@
    }

    Write-Host "`n[3/3] Extracting & running automated VPS setup (Node.js 24, systemd, Nginx port 80)..." -ForegroundColor Green
    $installBlock = @'
set -e
sudo mkdir -p /opt/setad-jang-1939-server
sudo tar -xzf /tmp/setad-jang-1939-server.tar.gz -C /opt/setad-jang-1939-server
rm -f /tmp/setad-jang-1939-server.tar.gz
sudo sed -i "s/\r$//" /opt/setad-jang-1939-server/install-vps.sh
sudo chmod +x /opt/setad-jang-1939-server/install-vps.sh
sudo bash /opt/setad-jang-1939-server/install-vps.sh
'@

    $remoteScript = (($cleanBlock + "`n" + $installBlock) -replace "`r`n","`n" -replace "`r","`n")
    $b64 = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($remoteScript))
    & ssh -t -p $Port "${User}@${ServerIp}" "echo $b64 | base64 -d | bash"
    if ($LASTEXITCODE -ne 0) { throw "Remote setup failed with exit code $LASTEXITCODE." }

    Write-Host "`nDONE! Open http://$ServerIp/ in your browser!" -ForegroundColor Cyan
}
finally {
    if (Test-Path $TempStage) { Remove-Item -Recurse -Force $TempStage -ErrorAction SilentlyContinue }
    if (Test-Path $TempTar)   { Remove-Item -Force $TempTar -ErrorAction SilentlyContinue }
}
