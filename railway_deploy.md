# Railway.app Deployment Guide

## Step 1: Create Railway Account
1. Go to https://railway.app
2. Sign up with GitHub account
3. It's completely FREE!

## Step 2: Prepare Files for Deployment

### Create package.json (if not exists)
```json
{
  "name": "gas-bill-websocket-server",
  "version": "1.0.0",
  "description": "WebSocket server for Gas Bill Update app",
  "main": "websocket_server.js",
  "scripts": {
    "start": "node websocket_server.js"
  },
  "dependencies": {
    "ws": "^8.14.0"
  },
  "engines": {
    "node": "18.x"
  }
}
```

### Create Procfile
```
web: node websocket_server.js
```

## Step 3: Update Server for Railway
```javascript
// Update websocket_server.js - Replace PORT section:
const PORT = process.env.PORT || 8081;
```

## Step 4: Deploy on Railway

### Method 1: GitHub (Recommended)
1. Create GitHub repository
2. Upload all files
3. Go to Railway.app
4. Click "Deploy from GitHub"
5. Select your repository
6. Automatic deployment starts!

### Method 2: Railway CLI
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Deploy
railway deploy
```

## Step 5: Get Your Railway URL
After deployment, you'll get URL like:
```
https://your-project.up.railway.app
```

For WebSocket connection:
```
wss://your-project.up.railway.app/client
wss://your-project.up.railway.app/admin
```

## Step 6: Update Flutter Apps
```dart
// Update both apps:
String _serverUrl = 'wss://your-project.up.railway.app/client';
String _serverUrl = 'wss://your-project.up.railway.app/admin';
```

## Benefits of Railway:
✅ Free forever
✅ Automatic HTTPS/WSS
✅ 24/7 uptime
✅ No sleep mode
✅ Custom domain support
✅ Environment variables
✅ Logs & monitoring

## Alternative: Render.com
If Railway doesn't work:
1. Go to render.com
2. Connect GitHub
3. Select "Web Service"
4. Deploy automatically

Your server will be:
```
wss://your-app.onrender.com/client
wss://your-app.onrender.com/admin
```