import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Whiteboard from '../components/Whiteboard';
import ChatBox from '../components/ChatBox';

/**
 * WhiteboardPage Component
 * Wrap-around page for the collaborative whiteboard component.
 */
const WhiteboardPage = () => {
    const [roomInput, setRoomInput] = useState('');
    const [activeRoom, setActiveRoom] = useState('general-study-vault');

    const presetRooms = [
        { id: 'general-study-vault', name: 'General Lounge' },
        { id: 'dsa-study-room', name: 'DSA & Algorithms' },
        { id: 'calculus-study-room', name: 'Calculus & Math' },
        { id: 'web-dev-board', name: 'Web Dev & Design' },
    ];

    const handleJoinCustomRoom = (e) => {
        e.preventDefault();
        const formattedRoom = roomInput.trim().toLowerCase().replace(/\s+/g, '-');
        if (formattedRoom) {
            setActiveRoom(formattedRoom);
            setRoomInput('');
        }
    };

    return (
        <div className="min-h-screen bg-[#DCE3EB] flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 pt-28 pb-8 sm:px-6 lg:px-8 flex-1 w-full space-y-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#8CA88C]">Interactive Study Board</h1>
                    <p className="text-xs sm:text-sm text-[#8CA88C] mt-1">
                        Brainstorm with your peers in real-time. Simply choose a study room or create a custom board and share the link.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <div className="space-y-6">
                        <div className="bg-[#2D3748] border border-[#8CA88C] rounded-2xl p-5 space-y-4 shadow-md">
                            <h2 className="text-sm font-bold text-[#E6E6E6] uppercase tracking-wider">Group Study Rooms</h2>
                            <div className="flex flex-col space-y-2">
                                {presetRooms.map((room) => (
                                    <button
                                        key={room.id}
                                        onClick={() => setActiveRoom(room.id)}
                                        className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${activeRoom === room.id
                                            ? 'bg-[#8CA88C] text-[#FAFAF8] shadow'
                                            : 'bg-[#FAFAF8] border border-[#8CA88C] hover:border-[#E6E6E6] text-[#8CA88C] hover:text-[#FAFAF8]'
                                            }`}
                                    >
                                        <span>{room.name}</span>
                                        <span
                                            className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${activeRoom === room.id ? 'bg-[#2D3748] text-[#FAFAF8]' : 'bg-[#2D3748] text-[#8CA88C]'
                                                }`}
                                        >
                                            Join
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="bg-[#2D3748] border border-[#8CA88C] rounded-2xl p-5 space-y-4 shadow-md">
                            <h2 className="text-sm font-bold text-[#E6E6E6] uppercase tracking-wider">Create Custom Room</h2>
                            <form onSubmit={handleJoinCustomRoom} className="space-y-2.5">
                                <input
                                    type="text"
                                    value={roomInput}
                                    onChange={(e) => setRoomInput(e.target.value)}
                                    placeholder="Enter room identifier..."
                                    required
                                    className="w-full px-3 py-2 border border-[#8CA88C] rounded-lg bg-[#FAFAF8] text-[#2D3748] placeholder-[#8CA88C] focus:outline-none focus:ring-2 focus:ring-[#8CA88C] text-xs transition-colors"
                                />
                                <button
                                    type="submit"
                                    className="w-full text-center py-2 bg-[#8CA88C] hover:bg-[#2D3748] text-[#FAFAF8] rounded-lg text-xs font-bold transition-colors shadow cursor-pointer"
                                >
                                    Join Room
                                </button>
                            </form>
                        </div>
                        <ChatBox roomId={activeRoom} />
                    </div>

                    <div className="lg:col-span-3">
                        <Whiteboard key={activeRoom} roomId={activeRoom} />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default WhiteboardPage;

