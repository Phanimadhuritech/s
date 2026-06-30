import React, { useEffect, useRef, useState } from 'react';
import io from 'socket.io-client';

const ChatBox = ({ roomId }) => {
    const socketRef = useRef(null);
    const chatEndRef = useRef(null);
    const [chatMessages, setChatMessages] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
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
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-4 shadow-md text-[#1E293B]">
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h2 className="text-sm font-bold">Study Room Chat</h2>
                    <p className="text-xs text-[#64748B]">Chat while you collaborate in this room.</p>
                </div>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${isConnected ? 'text-green-600' : 'text-slate-400'}`}>
                    {isConnected ? 'Live' : 'Offline'}
                </span>
            </div>

            <div className="h-52 overflow-y-auto rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 space-y-2 text-sm">
                {chatMessages.length === 0 ? (
                    <div className="text-xs text-[#64748B]/60">No messages yet. Start the conversation.</div>
                ) : (
                    chatMessages.map((msg, idx) => (
                        <div
                            key={`${msg.timestamp || idx}-${idx}`}
                            className={`rounded-2xl p-2.5 max-w-[85%] ${msg.self ? 'bg-[#0F5A47]/10 border border-[#0F5A47]/20 ml-auto text-[#1E2229]' : 'bg-[#FFFFFF] border border-[#E6E4DF] text-[#535A66]'}`}
                        >
                            <div className="flex items-center justify-between gap-2 text-[10px] text-slate-400 mb-1 font-semibold">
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
                    className="flex-1 rounded-2xl border border-[#E6E4DF] bg-[#FAF9F6] text-[#1E2229] placeholder-slate-400 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5A47]"
                />
                <button
                    onClick={sendChatMessage}
                    className="rounded-2xl bg-[#0F5A47] text-white px-4 py-2 text-sm font-bold hover:bg-[#0A3E31] transition-colors cursor-pointer"
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default ChatBox;
