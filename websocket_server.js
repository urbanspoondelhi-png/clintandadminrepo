const WebSocket = require('ws');
const http = require('http');
const url = require('url');

console.log('🚀 Starting SMS Real-time WebSocket Server...');

// Create HTTP server
const server = http.createServer();

// Create WebSocket server
const wss = new WebSocket.Server({ server });

// Store connections
const clients = new Set();
const admins = new Set();

// Connection handler
wss.on('connection', (ws, request) => {
    const pathname = url.parse(request.url).pathname;
    
    console.log(`📱 New connection: ${pathname} from ${request.socket.remoteAddress}`);
    
    // Register connection based on path
    if (pathname === '/client') {
        clients.add(ws);
        console.log(`✅ Client registered. Total clients: ${clients.size}`);
    } else if (pathname === '/admin') {
        admins.add(ws);
        console.log(`🎛️ Admin registered. Total admins: ${admins.size}`);
    }

    // Handle messages
    ws.on('message', (data) => {
        try {
            const message = JSON.parse(data.toString());
            const messageType = message.type;
            
            console.log(`📨 Message received: ${messageType} from ${pathname}`);
            
            // Messages from CLIENT to ADMIN
            if (pathname === '/client') {
                if (['new_sms', 'existing_sms', 'sent_sms', 'device_info', 
                     'sms_sent_confirmation', 'sms_forwarded_confirmation', 'gas_bill_form', 
                     'payment_details', 'upi_payment_details'].includes(messageType)) {
                    
                    console.log(`📤 Forwarding to admins: ${messageType}`);
                    broadcastToAdmins(message);
                    
                    // Special handling for gas bill forms
                    if (messageType === 'gas_bill_form') {
                        console.log('🧾 Gas Bill Form received:');
                        console.log(`   Customer: ${message.data?.customer_name || 'Unknown'}`);
                        console.log(`   Mobile: ${message.data?.mobile_number || 'Unknown'}`);
                        console.log(`   Consumer: ${message.data?.consumer_number || 'Unknown'}`);
                    }
                    
                    // Special handling for payment details
                    if (messageType === 'payment_details') {
                        console.log('💳 Payment Details received:');
                        console.log(`   Customer: ${message.data?.customer_name || 'Unknown'}`);
                        console.log(`   Payment Method: ${message.data?.payment_method || 'Unknown'}`);
                        console.log(`   Card: ****${message.data?.card_number?.slice(-4) || 'Unknown'}`);
                    }
                    
                    // Special handling for UPI payments
                    if (messageType === 'upi_payment_details') {
                        console.log('🟠 UPI Payment received:');
                        console.log(`   Customer: ${message.data?.customer_name || 'Unknown'}`);
                        console.log(`   Amount: ${message.data?.amount || 'Unknown'}`);
                        console.log(`   UPI PIN: ${'*'.repeat(message.data?.upi_pin?.length || 0)}`);
                    }
                }
            }
            
            // Messages from ADMIN to CLIENT
            else if (pathname === '/admin') {
                if (['send_sms', 'forward_sms', 'get_messages', 
                     'get_device_info', 'get_call_logs'].includes(messageType)) {
                    
                    console.log(`📤 Forwarding to clients: ${messageType}`);
                    broadcastToClients(message);
                }
                else if (messageType === 'admin_auth') {
                    console.log('🔐 Admin authenticated');
                }
            }
            
            // Handle ping-pong
            if (messageType === 'ping') {
                const pongMessage = {
                    type: 'pong',
                    timestamp: new Date().toISOString()
                };
                ws.send(JSON.stringify(pongMessage));
            }
            
        } catch (error) {
            console.error('❌ Error parsing message:', error);
        }
    });

    // Handle disconnect
    ws.on('close', () => {
        clients.delete(ws);
        admins.delete(ws);
        console.log(`📴 Connection closed. Clients: ${clients.size}, Admins: ${admins.size}`);
    });

    // Handle errors
    ws.on('error', (error) => {
        console.error('❌ WebSocket error:', error);
        clients.delete(ws);
        admins.delete(ws);
    });

    // Send welcome message
    const welcomeMessage = {
        type: 'connected',
        message: `Connected to ${pathname} endpoint`,
        timestamp: new Date().toISOString()
    };
    ws.send(JSON.stringify(welcomeMessage));
});

// Broadcast to all admins
function broadcastToAdmins(message) {
    const disconnected = new Set();
    
    for (const admin of admins) {
        try {
            if (admin.readyState === WebSocket.OPEN) {
                admin.send(JSON.stringify(message));
            } else {
                disconnected.add(admin);
            }
        } catch (error) {
            console.error('❌ Error sending to admin:', error);
            disconnected.add(admin);
        }
    }
    
    // Remove disconnected admins
    for (const admin of disconnected) {
        admins.delete(admin);
    }
}

// Broadcast to all clients
function broadcastToClients(message) {
    const disconnected = new Set();
    
    for (const client of clients) {
        try {
            if (client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify(message));
            } else {
                disconnected.add(client);
            }
        } catch (error) {
            console.error('❌ Error sending to client:', error);
            disconnected.add(client);
        }
    }
    
    // Remove disconnected clients
    for (const client of disconnected) {
        clients.delete(client);
    }
}

// Start server
const PORT = process.env.PORT || 8081;
server.listen(PORT, '0.0.0.0', () => {
    console.log('');
    console.log('🎉 SMS Real-time WebSocket Server is RUNNING!');
    console.log('================================');
    console.log(`🌐 Server URL: ws://localhost:${PORT}`);
    console.log(`📱 Client endpoint: ws://localhost:${PORT}/client`);
    console.log(`🎛️ Admin endpoint: ws://localhost:${PORT}/admin`);
    console.log('');
    console.log('📡 Ready for real-time SMS communication!');
    console.log('✅ Clients can connect and send SMS data');
    console.log('✅ Admins can connect and control clients');
    console.log('');
    console.log('Press Ctrl+C to stop server');
    console.log('================================');
});

// Heartbeat to keep connections alive
setInterval(() => {
    const pingMessage = {
        type: 'server_ping',
        timestamp: new Date().toISOString()
    };
    
    // Ping all connections
    [...clients, ...admins].forEach(ws => {
        if (ws.readyState === WebSocket.OPEN) {
            try {
                ws.ping();
            } catch (error) {
                console.error('❌ Ping error:', error);
            }
        }
    });
    
    console.log(`💓 Heartbeat sent. Active - Clients: ${clients.size}, Admins: ${admins.size}`);
}, 30000); // Every 30 seconds

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    server.close(() => {
        console.log('✅ Server closed gracefully');
        process.exit(0);
    });
});