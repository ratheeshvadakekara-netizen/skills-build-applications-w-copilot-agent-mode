# Test script for OctoFit Tracker API endpoints (PowerShell)

$CODESPACE_NAME = $env:CODESPACE_NAME
$API_URL = if ($CODESPACE_NAME) { "https://$CODESPACE_NAME-8000.app.github.dev" } else { "http://localhost:8000" }

Write-Host "🧪 Testing OctoFit Tracker API" -ForegroundColor Cyan
Write-Host "📍 API URL: $API_URL" -ForegroundColor Yellow
Write-Host ""

# Test health endpoint
Write-Host "1️⃣  Testing /api/health endpoint:" -ForegroundColor Green
try {
    $response = Invoke-WebRequest -Uri "$API_URL/api/health" -UseBasicParsing
    $response.Content | ConvertFrom-Json | ConvertTo-Json | Write-Host
} catch {
    Write-Host "Error: Could not connect to API - $_" -ForegroundColor Red
}
Write-Host ""

# Test get users endpoint
Write-Host "2️⃣  Testing /api/users endpoint:" -ForegroundColor Green
try {
    $response = Invoke-WebRequest -Uri "$API_URL/api/users" -UseBasicParsing
    $response.Content | ConvertFrom-Json | ConvertTo-Json | Write-Host
} catch {
    Write-Host "Error: Could not fetch users - $_" -ForegroundColor Red
}
Write-Host ""

# Test get activities endpoint
Write-Host "3️⃣  Testing /api/activities endpoint:" -ForegroundColor Green
try {
    $response = Invoke-WebRequest -Uri "$API_URL/api/activities" -UseBasicParsing
    $response.Content | ConvertFrom-Json | ConvertTo-Json | Write-Host
} catch {
    Write-Host "Error: Could not fetch activities - $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "✅ API endpoint tests complete!" -ForegroundColor Cyan
