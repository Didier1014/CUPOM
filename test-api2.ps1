param()

$clientId = "a18caa61-79ce-4f7d-8f64-530ddaa763a9"
$secret = "kdT0FbVIUo558GF2G1x9HXSqBfqyKGIzmwaZYhoN"
$base = "https://e2payments.explicador.co.mz"

# Get token
Write-Host "=== Getting Token ===" -ForegroundColor Cyan
$body = @{grant_type="client_credentials"; client_id=$clientId; client_secret=$secret} | ConvertTo-Json
$tokenResp = Invoke-RestMethod -Uri "$base/oauth/token" -Method Post -ContentType "application/json" -Body $body
$token = $tokenResp.access_token
Write-Host "Token OK: $($token.Substring(0,30))..." -ForegroundColor Green

# Test M-Pesa - capture error body
Write-Host "`n=== M-Pesa Test ===" -ForegroundColor Cyan
try {
    $payBody = @{client_id=$clientId; amount="197"; phone="841234567"; reference="TEST-001"} | ConvertTo-Json
    $payResp = Invoke-RestMethod -Uri "$base/v1/c2b/mpesa-payment/202939" -Method Post -ContentType "application/json" -Headers @{Authorization="Bearer $token"} -Body $payBody
    Write-Host "SUCCESS:" -ForegroundColor Green
    $payResp | ConvertTo-Json
} catch {
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $errorBody = $reader.ReadToEnd()
    Write-Host "Status: $($_.Exception.Response.StatusCode)" -ForegroundColor Yellow
    Write-Host "Body: $errorBody" -ForegroundColor Red
}

# Test Emola - capture error body
Write-Host "`n=== Emola Test ===" -ForegroundColor Cyan
try {
    $payBody = @{client_id=$clientId; amount="197"; phone="861234567"; reference="TEST-002"} | ConvertTo-Json
    $payResp = Invoke-RestMethod -Uri "$base/v1/c2b/emola-payment/223441" -Method Post -ContentType "application/json" -Headers @{Authorization="Bearer $token"} -Body $payBody
    Write-Host "SUCCESS:" -ForegroundColor Green
    $payResp | ConvertTo-Json
} catch {
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $errorBody = $reader.ReadToEnd()
    Write-Host "Status: $($_.Exception.Response.StatusCode)" -ForegroundColor Yellow
    Write-Host "Body: $errorBody" -ForegroundColor Red
}

# Test different body formats
Write-Host "`n=== M-Pesa - try without client_id ===" -ForegroundColor Cyan
try {
    $payBody = @{amount="197"; phone="841234567"; reference="TEST-003"} | ConvertTo-Json
    $payResp = Invoke-RestMethod -Uri "$base/v1/c2b/mpesa-payment/202939" -Method Post -ContentType "application/json" -Headers @{Authorization="Bearer $token"} -Body $payBody
    Write-Host "SUCCESS:" -ForegroundColor Green
    $payResp | ConvertTo-Json
} catch {
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $errorBody = $reader.ReadToEnd()
    Write-Host "Status: $($_.Exception.Response.StatusCode)" -ForegroundColor Yellow
    Write-Host "Body: $errorBody" -ForegroundColor Red
}

Write-Host "`n=== M-Pesa - try with wallet_id in body ===" -ForegroundColor Cyan
try {
    $payBody = @{client_id=$clientId; wallet_id="202939"; amount="197"; phone="841234567"; reference="TEST-004"} | ConvertTo-Json
    $payResp = Invoke-RestMethod -Uri "$base/v1/c2b/mpesa-payment" -Method Post -ContentType "application/json" -Headers @{Authorization="Bearer $token"} -Body $payBody
    Write-Host "SUCCESS:" -ForegroundColor Green
    $payResp | ConvertTo-Json
} catch {
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $errorBody = $reader.ReadToEnd()
    Write-Host "Status: $($_.Exception.Response.StatusCode)" -ForegroundColor Yellow
    Write-Host "Body: $errorBody" -ForegroundColor Red
}
