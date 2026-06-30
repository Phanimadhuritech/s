import React, { useRef, useState, useEffect } from 'react';
import io from 'socket.io-client';
import API from '../api/axiosInstance';

/**
 * Whiteboard Component
 * Real-time collaborative HTML5 canvas whiteboard using Socket.io client.
 */
const Whiteboard = ({ roomId = 'general-whiteboard' }) => {
    const canvasRef = useRef(null);
    const socketRef = useRef(null);
    const currentPageRef = useRef(null);
    const isDrawing = useRef(false);
    const lastPos = useRef({ x: 0, y: 0 });
    const chatEndRef = useRef(null);

    const [color, setColor] = useState('#0F5A47');
    const [size, setSize] = useState(5);
    const [isEraser, setIsEraser] = useState(false);
    const [isConnected, setIsConnected] = useState(false);
    const [pages, setPages] = useState([]);
    const [currentPageId, setCurrentPageId] = useState(null);

    const colorPresets = [
        { name: 'Scholastic Sage', value: '#0F5A47' },
        { name: 'Slate Dark', value: '#1E2229' },
        { name: 'Emerald Green', value: '#15803D' },
        { name: 'Crimson Red', value: '#C2410C' },
        { name: 'Amber Orange', value: '#D97706' }
    ];

    const drawGridPattern = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#FAF9F6';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = 'rgba(203, 213, 225, 0.4)';
        ctx.lineWidth = 1;

        const gridSize = 40;
        for (let x = 0; x < canvas.width; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }

        for (let y = 0; y < canvas.height; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
    };

    const clearLocalCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawGridPattern();
    };

    const drawRemote = (data) => {
        const canvas = canvasRef.current;
        if (!canvas || !data) return;
        const ctx = canvas.getContext('2d');

        const x0 = data.x0 * canvas.width;
        const y0 = data.y0 * canvas.height;
        const x1 = data.x1 * canvas.width;
        const y1 = data.y1 * canvas.height;

        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.strokeStyle = data.color || '#0F5A47';
        ctx.lineWidth = data.size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
    };

    const getCoordinates = (e) => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: 0, y: 0 };

        const rect = canvas.getBoundingClientRect();
        let clientX = 0;
        let clientY = 0;

        if (e.touches && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = e.clientX;
            clientY = e.clientY;
        }

        return {
            x: ((clientX - rect.left) / rect.width) * canvas.width,
            y: ((clientY - rect.top) / rect.height) * canvas.height,
        };
    };

    const joinPageRoom = (pageId) => {
        const socket = socketRef.current;
        if (!socket || !pageId) return;
        const previousPageId = currentPageRef.current;
        clearLocalCanvas();
        if (previousPageId && previousPageId !== pageId) {
            socket.emit('leave-room', { roomId, pageId: previousPageId });
        }
        socket.emit('join-room', { roomId, pageId });
        currentPageRef.current = pageId;
    };

    const startDrawing = (e) => {
        if (e.cancelable) e.preventDefault();
        isDrawing.current = true;
        lastPos.current = getCoordinates(e);
    };

    const draw = (e) => {
        if (!isDrawing.current) return;
        if (e.cancelable) e.preventDefault();

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const currentPos = getCoordinates(e);
        const brushColor = isEraser ? '#F5F7FA' : color;

        ctx.beginPath();
        ctx.moveTo(lastPos.current.x, lastPos.current.y);
        ctx.lineTo(currentPos.x, currentPos.y);
        ctx.strokeStyle = brushColor;
        ctx.lineWidth = isEraser ? size * 4 : size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        if (socketRef.current && socketRef.current.connected) {
            socketRef.current.emit('drawing', {
                roomId,
                pageId: currentPageId,
                x0: lastPos.current.x / canvas.width,
                y0: lastPos.current.y / canvas.height,
                x1: currentPos.x / canvas.width,
                y1: currentPos.y / canvas.height,
                color: brushColor,
                size: isEraser ? size * 4 : size,
            });
        }

        lastPos.current = currentPos;
    };

    const stopDrawing = () => {
        isDrawing.current = false;
    };

    const handleClearCanvas = () => {
        if (window.confirm('Are you sure you want to clear the whiteboard for everyone?')) {
            clearLocalCanvas();
            if (socketRef.current && socketRef.current.connected) {
                socketRef.current.emit('clear-canvas', { roomId, pageId: currentPageId });
            }
        }
    };

    useEffect(() => {
        const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
        const socket = io(socketUrl, {
            transports: ['websocket', 'polling'],
        });

        socketRef.current = socket;

        socket.on('connect', () => {
            setIsConnected(true);
            if (currentPageRef.current) {
                socket.emit('join-room', { roomId, pageId: currentPageRef.current });
            }
        });

        socket.on('disconnect', () => {
            setIsConnected(false);
        });

        socket.on('drawing', drawRemote);
        socket.on('load-whiteboard', (payload) => {
            try {
                clearLocalCanvas();
                const strokes = payload && payload.strokes ? payload.strokes : [];
                strokes.forEach(drawRemote);
            } catch (err) {
                console.error('Failed to render loaded whiteboard:', err);
            }
        });
        socket.on('clear-canvas', clearLocalCanvas);

        return () => {
            socket.off('drawing', drawRemote);
            socket.off('load-whiteboard');
            socket.off('clear-canvas', clearLocalCanvas);
            socket.disconnect();
        };
    }, [roomId]);

    useEffect(() => {
        const loadPages = async () => {
            try {
                const res = await API.get(`/whiteboard/${roomId}/pages`);
                const list = res.data.pages || [];
                if (list.length > 0) {
                    setPages(list);
                    setCurrentPageId(list[0].pageId);
                } else {
                    const createRes = await API.post(`/whiteboard/${roomId}/pages`, { title: 'Page 1' });
                    const newPage = { pageId: createRes.data.pageId, title: createRes.data.title };
                    setPages([newPage]);
                    setCurrentPageId(newPage.pageId);
                }
            } catch (err) {
                console.error('Failed to load/create pages:', err);
            }
        };

        loadPages();
    }, [roomId]);

    useEffect(() => {
        if (!currentPageId) return;
        joinPageRoom(currentPageId);

        const loadPage = async () => {
            try {
                const res = await API.get(`/whiteboard/${roomId}/pages/${currentPageId}`);
                clearLocalCanvas();
                const strokes = res.data.strokes || [];
                strokes.forEach(drawRemote);
            } catch (err) {
                console.error('Failed to fetch page strokes:', err);
            }
        };

        loadPage();
    }, [currentPageId, roomId]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = 1600;
        canvas.height = 900;
        drawGridPattern();
    }, []);

    return (
        <div className="bg-[#FFFFFF] border border-[#E6E4DF] rounded-2xl p-4 sm:p-6 shadow-xl w-full flex flex-col space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                    <h2 className="text-xl font-bold text-[#1E293B] flex items-center gap-2">
                        🎨 Shared Collaboration Whiteboard
                    </h2>
                    <p className="text-xs text-[#64748B] mt-0.5">
                        Room: <strong className="text-[#1E293B] font-semibold">{roomId}</strong>
                    </p>
                </div>
                <div className="flex items-center space-x-2 flex-wrap">
                    <select
                        value={currentPageId || ''}
                        onChange={(e) => {
                            clearLocalCanvas();
                            setCurrentPageId(e.target.value);
                        }}
                        className="bg-[#FAF9F6] border border-[#E6E4DF] text-[#1E293B] text-sm rounded px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#0F5A47] cursor-pointer"
                    >
                        {pages.map((p) => (
                            <option key={p.pageId} value={p.pageId}>
                                {p.title || p.pageId}
                            </option>
                        ))}
                    </select>
                    <button
                        onClick={async () => {
                            try {
                                const res = await API.post(`/whiteboard/${roomId}/pages`, { title: `Page ${pages.length + 1}` });
                                const newPage = { pageId: res.data.pageId, title: res.data.title };
                                setPages((prev) => [...prev, newPage]);
                                setCurrentPageId(newPage.pageId);
                            } catch (err) {
                                console.error('Failed to create page:', err);
                            }
                        }}
                        className="px-3 py-1 bg-[#0F5A47] hover:bg-[#0A3E31] text-white rounded text-sm font-semibold transition-colors cursor-pointer"
                    >
                        + New Page
                    </button>
                    <button
                        onClick={async () => {
                            if (!currentPageId) return;
                            if (!window.confirm('Delete this page? This cannot be undone.')) return;
                            const socket = socketRef.current;
                            if (socket) {
                                socket.emit('leave-room', { roomId, pageId: currentPageId });
                            }
                            try {
                                await API.delete(`/whiteboard/${roomId}/pages/${currentPageId}`);
                                const updated = pages.filter((p) => p.pageId !== currentPageId);
                                if (updated.length > 0) {
                                    setPages(updated);
                                    setCurrentPageId(updated[0].pageId);
                                } else {
                                    const createRes = await API.post(`/whiteboard/${roomId}/pages`, { title: 'Page 1' });
                                    const newPage = { pageId: createRes.data.pageId, title: createRes.data.title };
                                    setPages([newPage]);
                                    setCurrentPageId(newPage.pageId);
                                }
                            } catch (err) {
                                console.error('Failed to delete page:', err);
                            }
                        }}
                        className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm font-semibold transition-colors cursor-pointer"
                    >
                        Delete Page
                    </button>
                </div>
                <div className="flex items-center space-x-2">
                    <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`} />
                    <span className="text-xs text-[#64748B] font-bold">
                        {isConnected ? 'Sync Connected' : 'Connecting Sync...'}
                    </span>
                </div>
            </div>

            <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-[#FFFFFF] border border-[#E6E4DF] shadow-inner">
                <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                    className="w-full h-full cursor-crosshair block"
                />
            </div>

            <div className="bg-[#FAF9F6] border border-[#E6E4DF] rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider mr-1">
                        Brush Colors:
                    </span>
                    {colorPresets.map((preset, idx) => (
                        <button
                            key={preset.name || `${preset.value}-${idx}`}
                            onClick={() => {
                                setColor(preset.value);
                                setIsEraser(false);
                            }}
                            className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 cursor-pointer ${color === preset.value && !isEraser
                                ? 'scale-110 border-[#FFFFFF] shadow-lg'
                                : 'border-slate-300'
                                }`}
                            style={{ backgroundColor: preset.value }}
                            title={preset.name}
                        />
                    ))}

                    {/* Custom RGB Color Picker */}
                    <div className="flex items-center gap-1.5 ml-2 border-l border-slate-200 pl-3">
                        <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider mr-1">
                            Custom:
                        </span>
                        <input
                            type="color"
                            value={color}
                            onChange={(e) => {
                                setColor(e.target.value);
                                setIsEraser(false);
                            }}
                            className="w-8 h-8 rounded-lg cursor-pointer border border-[#E6E4DF] p-0.5 bg-transparent transition-transform hover:scale-105"
                            title="Choose custom color"
                        />
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-5 w-full md:w-auto justify-between md:justify-start">
                    <div className="flex items-center bg-[#FAF9F6]/50 border border-[#E6E4DF] rounded-lg p-0.5 space-x-1">
                        <button
                            onClick={() => setIsEraser(false)}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer ${!isEraser ? 'bg-[#0F5A47] text-white shadow-sm' : 'text-[#64748B] hover:text-[#1E293B]'
                                }`}
                        >
                            ✏️ Pen
                        </button>
                        <button
                            onClick={() => setIsEraser(true)}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer ${isEraser ? 'bg-[#0F5A47] text-white shadow-sm' : 'text-[#64748B] hover:text-[#1E293B]'
                                }`}
                        >
                            🧽 Eraser
                        </button>
                    </div>

                    <div className="flex items-center space-x-3 flex-1 md:flex-none">
                        <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
                            Size:
                        </span>
                        <input
                            type="range"
                            min="1"
                            max="25"
                            value={size}
                            onChange={(e) => setSize(parseInt(e.target.value, 10))}
                            className="w-24 md:w-32 accent-[#0F5A47] cursor-pointer h-1.5 bg-[#FAF9F6] rounded-lg appearance-none"
                        />
                        <span className="text-xs text-[#64748B] font-mono font-bold w-6">
                            {size}px
                        </span>
                    </div>
                </div>

                <div className="flex space-x-2">
                    <button
                        onClick={handleClearCanvas}
                        className="px-4 py-2 border border-[#0F5A47] bg-[#FFFFFF] text-[#0F5A47] hover:bg-[#EFF7F4] rounded-lg text-xs font-bold transition-all shadow-sm flex items-center gap-1 cursor-pointer"
                        title="Clear whiteboard for everyone in the room"
                    >
                        🗑️ Clear Canvas
                    </button>
                </div>
            </div>

        </div>
    );
};

export default Whiteboard;
