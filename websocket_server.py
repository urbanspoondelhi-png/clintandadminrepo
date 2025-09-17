#!/usr/bin/env python3
"""
Simple WebSocket server for SMS Client-Admin communication
Run this server to enable communication between client and admin apps
"""

import asyncio
import websockets
import json
import logging
from datetime import datetime

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class SMSWebSocketServer:
    def __init__(self):
        self.clients = set()  # Client devices
        self.admins = set()   # Admin devices
        self.all_connections = set()

    async def register_connection(self, websocket, path):
        """Register a new WebSocket connection"""
        self.all_connections.add(websocket)
        logger.info(f"New connection from {websocket.remote_address}")
        
        if path == "/client":
            self.clients.add(websocket)
            logger.info(f"Client registered: {websocket.remote_address}")
        elif path == "/admin":
            self.admins.add(websocket)
            logger.info(f"Admin registered: {websocket.remote_address}")
        else:
            logger.info(f"Unknown connection type for path: {path}")

    async def unregister_connection(self, websocket):
        """Unregister a WebSocket connection"""
        self.all_connections.discard(websocket)
        self.clients.discard(websocket)
        self.admins.discard(websocket)
        logger.info(f"Connection closed: {websocket.remote_address}")

    async def broadcast_to_admins(self, message):
        """Send message to all connected admin devices"""
        if self.admins:
            disconnected = set()
            for admin in self.admins:
                try:
                    await admin.send(json.dumps(message))
                except websockets.exceptions.ConnectionClosed:
                    disconnected.add(admin)
                except Exception as e:
                    logger.error(f"Error sending to admin: {e}")
                    disconnected.add(admin)
            
            # Remove disconnected admins
            self.admins -= disconnected
            self.all_connections -= disconnected

    async def broadcast_to_clients(self, message):
        """Send message to all connected client devices"""
        if self.clients:
            disconnected = set()
            for client in self.clients:
                try:
                    await client.send(json.dumps(message))
                except websockets.exceptions.ConnectionClosed:
                    disconnected.add(client)
                except Exception as e:
                    logger.error(f"Error sending to client: {e}")
                    disconnected.add(client)
            
            # Remove disconnected clients
            self.clients -= disconnected
            self.all_connections -= disconnected

    async def handle_message(self, websocket, message):
        """Handle incoming messages and route them appropriately"""
        try:
            data = json.loads(message)
            message_type = data.get('type')
            
            logger.info(f"Received message type: {message_type} from {websocket.remote_address}")
            
            # Messages from client to admin
            if websocket in self.clients:
                if message_type in ['new_sms', 'existing_sms', 'sent_sms', 'device_info', 
                                  'sms_sent_confirmation', 'sms_forwarded_confirmation']:
                    await self.broadcast_to_admins(data)
                elif message_type == 'pong':
                    # Handle pong from client
                    pass
                
            # Messages from admin to client
            elif websocket in self.admins:
                if message_type in ['send_sms', 'forward_sms', 'get_messages', 
                                  'get_device_info', 'get_call_logs']:
                    await self.broadcast_to_clients(data)
                elif message_type == 'admin_auth':
                    # Handle admin authentication
                    logger.info("Admin authenticated")
                elif message_type == 'pong':
                    # Handle pong from admin
                    pass
            
            # Ping-pong for both
            if message_type == 'ping':
                pong_message = {'type': 'pong', 'timestamp': datetime.now().isoformat()}
                await websocket.send(json.dumps(pong_message))
                
        except json.JSONDecodeError:
            logger.error(f"Invalid JSON received from {websocket.remote_address}")
        except Exception as e:
            logger.error(f"Error handling message: {e}")

    async def handle_connection(self, websocket, path):
        """Handle a WebSocket connection"""
        await self.register_connection(websocket, path)
        try:
            async for message in websocket:
                await self.handle_message(websocket, message)
        except websockets.exceptions.ConnectionClosed:
            logger.info(f"Connection closed normally: {websocket.remote_address}")
        except Exception as e:
            logger.error(f"Error in connection handler: {e}")
        finally:
            await self.unregister_connection(websocket)

async def main():
    server = SMSWebSocketServer()
    
    logger.info("Starting SMS WebSocket Server...")
    logger.info("Client endpoint: ws://localhost:8080/client")
    logger.info("Admin endpoint: ws://localhost:8080/admin")
    
    start_server = websockets.serve(
        server.handle_connection,
        "0.0.0.0",  # Listen on all interfaces
        8080,
        ping_interval=30,
        ping_timeout=10
    )
    
    await start_server
    logger.info("SMS WebSocket Server is running on port 8080")
    
    # Keep the server running
    await asyncio.Future()  # Run forever

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        logger.info("Server stopped by user")
    except Exception as e:
        logger.error(f"Server error: {e}")