@echo off
echo Starting Gas Bill Update WebSocket Server...
echo ============================================
echo.
echo Server will start on: ws://localhost:8081
echo Client endpoint: ws://localhost:8081/client  
echo Admin endpoint: ws://localhost:8081/admin
echo.
echo Press Ctrl+C to stop server
echo ============================================
echo.

node websocket_server.js

pause