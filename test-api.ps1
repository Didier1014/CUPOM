param(
    [string]$Test = "token"
)

$clientId = "a18caa61-79ce-4f7d-8f64-530ddaa763a9"
$secret = "kdT0FbVIUo558GF2G1x9HXSqBfqyKGIzmwaZYhoN"
$base = "https://e2payments.explicador.co.mz"

Write-Host "=== TEST 1: OAuth Token ===" -ForegroundColor Cyan
try {
    $body = @{grant_type="client_credentials"; client_id=$clientId; client_secret=$secret} | ConvertTo-Json
    $resp = Invoke-RestMethod -Uri "$base/oauth/token" -Method Post -ContentType "application/json" -Body $body
    Write-Host "SUCCESS!" -ForegroundColor Green
    $resp | ConvertTo-Json
    $token = $resp.access_token
} catch {
    Write-Host "FAILED: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Status: $($_.Exception.Response.StatusCode)" -ForegroundColor Yellow
}

Write-Host "`n=== TEST 2: M-Pesa Payment (dummy) ===" -ForegroundColor Cyan
try {
    $tokenBody = @{grant_type="client_credentials"; client_id=$clientId; client_secret=$secret} | ConvertTo-Json
    $tokenResp = Invoke-RestMethod -Uri "$base/oauth/token" -Method Post -ContentType "application/json" -Body $tokenBody
    $token = $tokenResp.access_token
    Write-Host "Token obtained: $($token.Substring(0,20))..."

    $payBody = @{client_id=$clientId; amount="197"; phone="841234567"; reference="TEST-$(Get-Date -Format yyyyMMddHHmmss)"} | ConvertTo-Json
    $payResp = Invoke-RestMethod -Uri "$base/v1/c2b/mpesa-payment/202939" -Method Post -ContentType "application/json" -Headers @{Authorization="Bearer $token"} -Body $payBody
    Write-Host "MPESA RESPONSE:" -ForegroundColor Green
    $payResp | ConvertTo-Json
} catch {
    Write-Host "MPESA RESPONSE:" -ForegroundColor Yellow
    Write-Host "Status: $($_.Exception.Response.StatusCode)"
    Write-Host "Message: $($_.Exception.Message)"
}

Write-Host "`n=== TEST 3: Emola Payment (dummy) ===" -ForegroundColor Cyan
try {
    $tokenBody = @{grant_type="client_credentials"; client_id=$clientId; client_secret=$secret} | ConvertTo-Json
    $tokenResp = Invoke-RestMethod -Uri "$base/oauth/token" -Method Post -ContentType "application/json" -Body $tokenBody
    $token = $tokenResp.access_token

    $payBody = @{client_id=$clientId; amount="197"; phone="861234567"; reference="TEST-$(Get-Date -Format yyyyMMddHHmmss)"} | ConvertTo-Json
    $payResp = Invoke-RestMethod -Uri "$base/v1/c2b/emola-payment/223441" -Method Post -ContentType "application/json" -Headers @{Authorization="Bearer $token"} -Body $payBody
    Write-Host "EMOLA RESPONSE:" -ForegroundColor Green
    $payResp | ConvertTo-Json
} catch {
    Write-Host "EMOLA RESPONSE:" -ForegroundColor Yellow
    Write-Host "Status: $($_.Exception.Response.StatusCode)"
    Write-Host "Message: $($_.Exception.Message)"
}

Write-Host "`nDone." -ForegroundColor Cyan
