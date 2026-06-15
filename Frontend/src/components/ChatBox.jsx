import React, { useEffect, useRef, useState } from 'react';
import io from 'socket.io-client';

const ChatBox = ({ roomId }) => {
    const socketRef = useRef(null);
    const chatEndRef = useRef(null);
    const [chatMessages, setChatMessages] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5001';
        const socket = io(socketUrl, { transports: ['websocket', 'polling'] });

        socketRef.current = socket;

        socket.on('connect', () => {
            setIsConnected(true);
            socket.emit('join-room', { roomId });
        });

        socket.on('disconnect', () => {
            setIsConnected(false);
        });

        socket.on('chat-message', (payload) => {
            if (!payload || !payload.content) return;
            setChatMessages((prev) => [...prev, { ...payload, self: false }]);
        });

        return () => {
            socket.off('connect');
            socket.off('disconnect');
            socket.off('chat-message');
            socket.disconnect();
        };
    }, []);

    useEffect(() => {
        if (socketRef.current && socketRef.current.connected) {
            socketRef.current.emit('join-room', { roomId });
        }
        setChatMessages([]);
    }, [roomId]);

    useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [chatMessages]);

    const sendChatMessage = () => {
        const content = chatInput.trim();
        if (!content || !socketRef.current || !socketRef.current.connected) return;

        const payload = {
            roomId,
            content,
            sender: 'Student',
            timestamp: new Date().toISOString(),
        };

        socketRef.current.emit('chat-message', payload);
        setChatMessages((prev) => [...prev, { ...payload, self: true }]);
        setChatInput('');
    };

    return (
        <div className="bg-[#2D3748] border border-[#8CA88C] rounded-2xl p-4 shadow-md text-[#FAFAF8]">
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h2 className="text-sm font-bold">Study Room Chat</h2>
                    <p className="text-xs text-[#8CA88C]">Chat while you collaborate in this room.</p>
                </div>
                <span className="text-[11px] uppercase tracking-wider text-[#8CA88C]">
                    {isConnected ? 'Live' : 'Offline'}
                </span>
            </div>

            <div className="h-52 overflow-y-auto rounded-2xl bg-[#1A202C] border border-[#8CA88C]/30 p-3 space-y-2 text-sm">
                {chatMessages.length === 0 ? (
                    <div className="text-xs text-[#8CA88C]">No messages yet. Start the conversation.</div>
                ) : (
                    chatMessages.map((msg, idx) => (
                        <div
                            key={`${msg.timestamp || idx}-${idx}`}
                            className={`rounded-2xl p-2 max-w-[85%] ${msg.self ? 'bg-[#8CA88C]/25 ml-auto text-[#FAFAF8]' : 'bg-[#FAFAF8]/10 text-[#E6E6E6]'}`}
                        >
                            <div className="flex items-center justify-between gap-2 text-[11px] text-[#8CA88C] mb-1">
                                <span>{msg.self ? 'You' : msg.sender || 'Student'}</span>
                                <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <div>{msg.content}</div>
                        </div>
                    ))
                )}
                <div ref={chatEndRef} />
            </div>

            <div className="mt-3 flex gap-2">
                <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            sendChatMessage();
                        }
                    }}
                    placeholder="Type a message..."
                    className="flex-1 rounded-2xl border border-[#8CA88C]/40 bg-[#FAFAF8] text-[#2D3748] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8CA88C]"
                />
                <button
                    onClick={sendChatMessage}
                    className="rounded-2xl bg-[#8CA88C] text-[#FAFAF8] px-4 py-2 text-sm font-semibold hover:bg-[#7ca479] transition-colors"
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default ChatBox;
