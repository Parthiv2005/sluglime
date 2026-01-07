Write-Host "🚀 Starting SlugLime Setup..." -ForegroundColor Cyan

# Check if node is installed
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Error "Node.js is not installed. Please install it first."
    exit 1
}

# Install Root Dependencies (inc. concurrently)
if (!(Test-Path "node_modules")) {
    Write-Host "📦 Installing root dependencies..." -ForegroundColor Yellow
    npm install
}

# Install Server Dependencies
if (!(Test-Path "server/node_modules")) {
    Write-Host "📦 Installing server dependencies..." -ForegroundColor Yellow
    npm install --prefix server
}

# Install Client Dependencies
if (!(Test-Path "client/node_modules")) {
    Write-Host "📦 Installing client dependencies..." -ForegroundColor Yellow
    npm install --prefix client
}

Write-Host "✅ Setup Complete. Starting Development Servers..." -ForegroundColor Green
Write-Host "Press Ctrl+C to stop both servers." -ForegroundColor Gray

# Run the dev script
npm run dev
