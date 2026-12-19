param(
    [Parameter(Mandatory = $true)]
    [string]$ServerIp,

    [Parameter(Mandatory = $true)]
    [string]$HtmlFile,

    [string]$User = "root",

    [int]$Port = 22
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $HtmlFile)) {
    Write-Error "HTML file not found: $HtmlFile"
    exit 1
}

Write-Host "[1/2] Uploading updated game HTML to $User@$ServerIp ..." -ForegroundColor Green
& scp -P $Port $HtmlFile "${User}@${ServerIp}:/tmp/setad-index.html"
if ($LASTEXITCODE -ne 0) { throw "SCP upload failed." }

Write-Host "[2/2] Installing new game HTML & restarting server (SQLite player database preserved)..." -ForegroundColor Green
$remoteCmd = 'set -e; sudo mv /tmp/setad-index.html /opt/setad-jang-1939-server/public/index.html; ' +
    'if systemctl list-unit-files | grep -q setad-jang-1939.service; then sudo systemctl restart setad-jang-1939; ' +
    'elif command -v pm2 >/dev/null 2>&1; then sudo pm2 restart setad-jang-1939; fi; ' +
    'sleep 1; curl -fsS http://127.0.0.1/api/health; echo ""'
& ssh -t -p $Port "${User}@${ServerIp}" $remoteCmd
if ($LASTEXITCODE -ne 0) { throw "Remote update failed." }

Write-Host "Updated successfully! Open http://$ServerIp/" -ForegroundColor Cyan
