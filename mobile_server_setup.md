# Mobile Server Setup Guide

## Option 1: Termux-based Node.js Server (Android)

### Step 1: Install Termux on Android
```bash
# Download Termux from F-Droid or GitHub
# https://github.com/termux/termux-app/releases
```

### Step 2: Setup Node.js in Termux
```bash
# Open Termux and run:
pkg update
pkg install nodejs
pkg install git
```

### Step 3: Setup Server
```bash
# Create server directory
mkdir gas_server
cd gas_server

# Copy websocket_server.js content
nano websocket_server.js
# (Paste the server code)

# Install dependencies
npm init -y
npm install ws

# Run server
node websocket_server.js
```

### Step 4: Get Mobile IP
```bash
# Find mobile IP
ifconfig wlan0
# Or
ip addr show wlan0
```

### Step 5: Update Apps
```dart
// Update WebSocket URLs in both apps:
String _serverUrl = 'ws://MOBILE_IP:8081/client';  // For client
String _serverUrl = 'ws://MOBILE_IP:8081/admin';   // For admin
```

## Option 2: Firebase Real-time Database (Cloud Solution)

### Advantages:
- No server maintenance
- 24/7 availability
- Scales automatically
- Works even when all devices are offline/online

### Implementation:
```dart
// Replace WebSocket with Firebase
// Add to pubspec.yaml:
dependencies:
  firebase_core: ^2.24.2
  firebase_database: ^10.4.9
```

## Option 3: Heroku Free Deployment

### Step 1: Create Heroku Account
- Sign up at heroku.com

### Step 2: Install Heroku CLI
```bash
# Download from heroku.com/cli
```

### Step 3: Deploy Server
```bash
# In your project folder
git init
heroku create gas-bill-server
git add .
git commit -m "Initial server"
git push heroku main
```

### Step 4: Get Heroku URL
```bash
heroku open
# Your server will be: https://gas-bill-server.herokuapp.com
```

## Option 4: Railway.app Deployment (Free)

### Easier than Heroku:
1. Go to railway.app
2. Connect GitHub
3. Deploy websocket_server.js
4. Get URL: https://your-app.railway.app

## Recommendation for You:

### **Best Options in Order:**

1. **Mobile Termux Server** (Immediate solution)
   - Use old Android phone as server
   - Keep it plugged in and connected to WiFi
   - No cost, immediate setup

2. **Firebase** (Most reliable)
   - Google's infrastructure
   - 99.99% uptime
   - No server management

3. **Railway.app** (Free cloud)
   - Easy deployment
   - Free tier available
   - Professional solution

### **Quick Mobile Server Setup:**

1. **Install Termux** on any Android device
2. **Copy websocket_server.js** to Termux
3. **Run server** with `node websocket_server.js`
4. **Update app IPs** to mobile's IP address
5. **Keep mobile plugged in** and connected to WiFi

**Mobile server 24/7 chalega aur tumhara laptop band kar sakte ho!**