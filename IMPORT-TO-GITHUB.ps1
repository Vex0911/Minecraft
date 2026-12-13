$ErrorActionPreference = 'Stop'

$Repository = 'https://github.com/Vex0911/Minecraft.git'
$Branch = 'main'
$Source = $PSScriptRoot
$RequiredFolders = @('assets', 'client', 'lang', 'scripts')
$RequiredFiles = @('index.html', 'README.md', 'SOURCE-MANIFEST.txt', 'ASSET-MANIFEST.txt', 'EXTRACTION_REPORT.json')

function Invoke-Git {
    param([string[]]$GitArgs)
    & git -C $script:RepoPath @GitArgs
    if ($LASTEXITCODE -ne 0) {
        throw "Git command failed: git $($GitArgs -join ' ')"
    }
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw 'Git is not installed or is not on PATH. Install Git for Windows, then run this script again.'
}

foreach ($folder in $RequiredFolders) {
    if (-not (Test-Path -LiteralPath (Join-Path $Source $folder) -PathType Container)) {
        throw "Missing required folder: $folder. Extract the complete ZIP before running this script."
    }
}
foreach ($file in $RequiredFiles) {
    if (-not (Test-Path -LiteralPath (Join-Path $Source $file) -PathType Leaf)) {
        throw "Missing required file: $file. Extract the complete ZIP before running this script."
    }
}

$script:RepoPath = Join-Path $env:TEMP ("eaglercraft-import-" + [guid]::NewGuid().ToString('N'))
Write-Host "Cloning $Repository ($Branch)..." -ForegroundColor Cyan
& git clone --branch $Branch --single-branch $Repository $RepoPath
if ($LASTEXITCODE -ne 0) {
    throw 'Could not clone the repository. Check your internet connection and GitHub access.'
}

Write-Host 'Copying the page shell, scripts, bundle, and extracted assets...' -ForegroundColor Cyan
foreach ($folder in $RequiredFolders) {
    Copy-Item -LiteralPath (Join-Path $Source $folder) -Destination $RepoPath -Recurse -Force
}
foreach ($file in $RequiredFiles) {
    Copy-Item -LiteralPath (Join-Path $Source $file) -Destination (Join-Path $RepoPath $file) -Force
}
Copy-Item -LiteralPath $PSCommandPath -Destination (Join-Path $RepoPath 'IMPORT-TO-GITHUB.ps1') -Force

# Ask for identity only if this Git installation has not been configured.
$name = (& git -C $RepoPath config user.name 2>$null)
if (-not $name) {
    $name = Read-Host 'Enter the name to use for this Git commit'
    if (-not $name.Trim()) { throw 'A Git author name is required.' }
    Invoke-Git @('config', 'user.name', $name)
}
$email = (& git -C $RepoPath config user.email 2>$null)
if (-not $email) {
    $email = Read-Host 'Enter the email to use for this Git commit (GitHub noreply email is fine)'
    if (-not $email.Trim()) { throw 'A Git author email is required.' }
    Invoke-Git @('config', 'user.email', $email)
}

Write-Host 'Staging project files...' -ForegroundColor Cyan
Invoke-Git @('add', 'index.html', 'README.md', 'scripts', 'assets', 'client', 'lang', 'SOURCE-MANIFEST.txt', 'ASSET-MANIFEST.txt', 'EXTRACTION_REPORT.json', 'IMPORT-TO-GITHUB.ps1')

$status = (& git -C $RepoPath status --porcelain)
if (-not $status) {
    Write-Host 'No new changes were found; the repository is already up to date.' -ForegroundColor Yellow
    exit 0
}

Write-Host 'Creating commit...' -ForegroundColor Cyan
Invoke-Git @('commit', '-m', 'Import separated Eaglercraft page and extracted client assets')
Write-Host 'Pushing to GitHub. Git may open a browser window for authentication...' -ForegroundColor Cyan
Invoke-Git @('push', 'origin', $Branch)

Write-Host ''
Write-Host 'Import completed successfully:' -ForegroundColor Green
Write-Host 'https://github.com/Vex0911/Minecraft'
Write-Host "Local clone: $RepoPath"
