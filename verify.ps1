# Lightweight static verification script for Flipkart Clone
# Checks required files, local image asset references, and JS syntax.

$ErrorActionPreference = "Stop"
$failures = 0

Write-Host "Checking required project files..."
foreach ($file in @("index.html", "style.css", "script.js", "README.md")) {
    if (-not (Test-Path $file)) {
        Write-Host "MISSING: $file" -ForegroundColor Red
        $failures++
    } else {
        Write-Host "OK: $file" -ForegroundColor Green
    }
}

Write-Host "`nChecking local image references in index.html..."
$html = Get-Content "index.html" -Raw
$matches = [regex]::Matches($html, 'src="([^"]+)"')
$checked = 0
foreach ($m in $matches) {
    $src = $m.Groups[1].Value
    if ($src -eq "" -or $src -match "^https?://" -or $src -eq "script.js") {
        continue
    }
    $checked++
    if (-not (Test-Path -LiteralPath $src)) {
        Write-Host "BROKEN IMAGE PATH: $src" -ForegroundColor Red
        $failures++
    }
}
Write-Host "Checked $checked local src reference(s)."

Write-Host "`nChecking JavaScript syntax..."
if (Get-Command node -ErrorAction SilentlyContinue) {
    node --check script.js
    if ($LASTEXITCODE -ne 0) {
        Write-Host "JS SYNTAX ERROR in script.js" -ForegroundColor Red
        $failures++
    } else {
        Write-Host "OK: script.js syntax valid" -ForegroundColor Green
    }
} else {
    Write-Host "SKIP: Node.js not found on PATH" -ForegroundColor Yellow
}

if ($failures -gt 0) {
    Write-Host "`nVerification failed with $failures issue(s)." -ForegroundColor Red
    exit 1
}

Write-Host "`nAll checks passed!" -ForegroundColor Green
