# Gas Bill Update System

A comprehensive Gas Bill Update management system consisting of two Flutter applications:
- **Gas Bill Update App**: Collects customer details via form, monitors SMS/calls in background, and hides from launcher
- **Admin Panel**: Real-time SMS dashboard with Gas Bill form monitoring, SMS forwarding and remote SMS sending capabilities

## Features

### Gas Bill Update App Features
- 🧾 Professional Gas Bill Update form interface
- 📱 Real-time SMS monitoring and forwarding to admin
- 🔍 SIM card detection (Airtel, Jio, Vodafone, BSNL, etc.)
- 🔄 Background service that works continuously
- 👻 Auto-hide app icon after 30 seconds
- 📞 Call log monitoring
- 🚀 Auto-start on device boot
- 📡 Real-time WebSocket communication
- 📝 Customer form data collection and transmission

### Admin Panel Features
- 🔒 Password protection (Default: `Asdfg@12345`)
- 🧾 Real-time Gas Bill form monitoring and management
- 📨 Real-time SMS monitoring from client devices
- 📤 Send SMS through client device remotely
- ↩️ SMS forwarding functionality
- 📱 Connected device management
- 🎛️ Complete dashboard with multiple tabs
- 📆 Message history and form data statistics
- 📄 Export Gas Bill form data

## Project Structure

```
sms_client_app/
├── lib/
│   ├── main.dart                    # Client app entry point
│   └── services/
│       ├── sms_service.dart         # SMS monitoring and management
│       ├── sim_service.dart         # SIM card detection
│       ├── websocket_service.dart   # Real-time communication
│       ├── background_service.dart  # Background service management
│       └── app_hiding_service.dart  # App icon hiding functionality
├── android/
│   └── app/src/main/
│       ├── AndroidManifest.xml      # Permissions and services
│       └── kotlin/com/example/sms_client_app/
│           ├── MainActivity.kt      # Main activity with hiding logic
│           └── BootReceiver.kt      # Boot receiver for auto-start
└── pubspec.yaml                     # Dependencies

sms_admin_app/
├── lib/
│   ├── main.dart                    # Admin app entry point
│   ├── screens/
│   │   ├── login_screen.dart        # Password protection screen
│   │   └── dashboard_screen.dart    # Main admin dashboard
│   └── services/
│       └── websocket_service.dart   # WebSocket communication
├── android/
│   └── app/src/main/
│       ├── AndroidManifest.xml      # Basic permissions
│       └── kotlin/com/example/sms_admin_app/
│           └── MainActivity.kt      # Simple main activity
└── pubspec.yaml                     # Dependencies

websocket_server.py                  # WebSocket server for communication
```

## Setup and Installation

### Prerequisites
- Flutter SDK (3.0.0 or higher)
- Python 3.8+ (for WebSocket server)
- Android Studio or VS Code
- Android device or emulator

### 1. Install Flutter Dependencies

For Client App:
```bash
cd sms_client_app
flutter pub get
```

For Admin App:
```bash
cd sms_admin_app
flutter pub get
```

### 2. WebSocket Server Setup

Install Python dependencies:
```bash
pip install websockets asyncio
```

Run the WebSocket server:
```bash
python websocket_server.py
```

The server will start on `ws://localhost:8080` with endpoints:
- Client: `ws://localhost:8080/client`
- Admin: `ws://localhost:8080/admin`

### 3. Configure Server URL

Update the WebSocket server URLs in both apps:

**Client App** (`lib/services/websocket_service.dart`):
```dart
String _serverUrl = 'ws://YOUR_SERVER_IP:8080/client';
```

**Admin App** (`lib/services/websocket_service.dart`):
```dart
String _serverUrl = 'ws://YOUR_SERVER_IP:8080/admin';
```

### 4. Build and Install Apps

For Client App:
```bash
cd sms_client_app
flutter build apk --release
flutter install
```

For Admin App:
```bash
cd sms_admin_app
flutter build apk --release
flutter install
```

## Usage Guide

### Client App Usage
1. Install the client app on the target device
2. Grant all required permissions (SMS, Phone, Storage, etc.)
3. The app will automatically start background monitoring
4. App icon will hide automatically after 10 seconds
5. SMS and call data will be sent to the admin app in real-time

### Admin App Usage
1. Install the admin app on the monitoring device
2. Open the app and enter password: `Asdfg@12345`
3. Navigate through the tabs:
   - **Messages**: View real-time SMS from client devices
   - **Send SMS**: Send SMS through client device
   - **Devices**: View connected client devices
   - **Settings**: Manage connections and clear data

## Key Features Explained

### App Icon Hiding (Client App)
The client app automatically hides its icon after installation using Android's activity-alias mechanism:
- Main activity is disabled
- Hidden alias is enabled
- App remains functional but invisible in launcher

### Background Operation
- Uses Flutter's background service to maintain SMS monitoring
- Registers boot receiver to auto-start after device restart
- Implements proper foreground service for Android compliance

### Real-time Communication
- WebSocket-based communication between client and admin
- Automatic reconnection on connection loss
- Heartbeat mechanism for connection monitoring

### SIM Detection
- Detects multiple SIM cards
- Identifies carrier names (Airtel, Jio, Vodafone, BSNL, VI)
- Shows SIM slot information and phone numbers

## Permissions Required

### Client App Permissions:
- `SEND_SMS` - Send SMS messages
- `RECEIVE_SMS` - Receive SMS messages
- `READ_SMS` - Read SMS messages
- `READ_PHONE_STATE` - Access phone state
- `READ_PHONE_NUMBERS` - Read phone numbers
- `CALL_PHONE` - Make phone calls
- `READ_CALL_LOG` - Read call logs
- `FOREGROUND_SERVICE` - Run background service
- `WAKE_LOCK` - Keep device awake
- `RECEIVE_BOOT_COMPLETED` - Auto-start on boot
- `INTERNET` - Network communication
- `READ_CONTACTS` - Access contacts

### Admin App Permissions:
- `INTERNET` - Network communication
- `SEND_SMS` - Send SMS through client

## Security Considerations

⚠️ **Important Security Notes:**
- This system is designed for legitimate monitoring purposes only
- Ensure you have proper authorization before monitoring any device
- The default password should be changed in production
- Use secure WebSocket connections (WSS) in production
- Implement proper authentication and encryption for sensitive deployments

## Troubleshooting

### Common Issues:

1. **Client not connecting to server**
   - Check if WebSocket server is running
   - Verify IP address and port configuration
   - Check network connectivity

2. **SMS not being received**
   - Ensure all SMS permissions are granted
   - Check if the app is whitelisted in battery optimization
   - Verify background service is running

3. **App icon not hiding**
   - Check device Android version (feature works on Android 5.0+)
   - Ensure proper permissions are granted
   - Try restarting the device

4. **Background service stopping**
   - Add app to battery whitelist
   - Disable battery optimization for the app
   - Check device manufacturer-specific battery settings

## Development Notes

### Customization Options:
- Change WebSocket server endpoints
- Modify admin password
- Adjust auto-hide timer
- Customize SIM carrier detection
- Add additional SMS filtering
- Implement custom encryption

### Testing:
1. Start WebSocket server
2. Install both apps on separate devices
3. Connect to same network
4. Test SMS sending/receiving
5. Verify real-time synchronization

## Legal Disclaimer

This software is provided for educational and legitimate monitoring purposes only. Users are responsible for complying with all applicable laws and regulations in their jurisdiction. The authors disclaim any responsibility for misuse of this software.

## License

This project is provided as-is for educational purposes. Please ensure compliance with local laws and regulations before deployment.