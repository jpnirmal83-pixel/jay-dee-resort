import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import RoomCard from './RoomCard';
import { Plus, Search, ShieldCheck, CreditCard, Clock, Star } from 'lucide-react';
import AddRoomForm from './AddRoomForm';
import BookingForm from './BookingForm';

const Hero = ({ onAddRoom }) => (
    <div className="relative h-[500px] w-full flex items-center justify-center overflow-hidden mb-12">
        <div className="absolute inset-0">
            <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920"
                alt="Resort Background"
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/60 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
            <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-sm font-medium mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                ✨ Experience Luxury like never before
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
                Find Your Perfect <br />
                <span className="text-gradient">Getaway</span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
                Discover the ultimate relaxation at Jay Dee Resort. Book your stay with exclusive offers and easy management.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                <button
                    onClick={onAddRoom}
                    className="btn btn-primary px-8 py-4 text-lg group"
                >
                    <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                    List Your Property
                </button>
                <button className="btn btn-secondary px-8 py-4 text-lg">
                    <Search size={20} /> Browse Rooms
                </button>
            </div>
        </div>
    </div>
);

const Features = () => (
    <div className="container grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
            { icon: ShieldCheck, title: "Secure Booking", desc: "Your payments and data are 100% secure with us." },
            { icon: Clock, title: "24/7 Support", desc: "Our team is here to assist you anytime, day or night." },
            { icon: Star, title: "Best Rates", desc: "We guarantee the best prices for your luxury stay." }
        ].map((feature, idx) => (
            <div key={idx} className="glass-panel p-6 text-center hover:bg-white/5 transition-colors">
                <div className="w-12 h-12 mx-auto bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 mb-4">
                    <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
            </div>
        ))}
    </div>
);

const Footer = () => (
    <footer className="border-t border-white/10 mt-20 bg-slate-900/50 backdrop-blur-lg">
        <div className="container py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-2xl font-bold mb-4 text-gradient">Jay Dee Resort</h2>
                    <p className="text-gray-400 max-w-sm">
                        Your premium destination for luxury and comfort. Manage your bookings with ease and style.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Rooms</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Contact</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li>123 Resort Drive</li>
                        <li>Paradise City, PC 56789</li>
                        <li>+1 (555) 123-4567</li>
                        <li>praveen@jaydeeresort.com</li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500 text-sm">
                © 2024 Jay Dee Resort. All rights reserved.
            </div>
        </div>
    </footer>
);

const Dashboard = () => {
    const { rooms } = useResort();
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [isAddRoomOpen, setIsAddRoomOpen] = useState(false);

    const handleBook = (room) => {
        setSelectedRoom(room);
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Hero onAddRoom={() => setIsAddRoomOpen(true)} />

            <Features />

            <div className="container flex-grow">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Explore Stays</h2>
                        <p className="text-gray-400">Handpicked rooms for your comfort</p>
                    </div>
                    {/* Optional: Filter buttons could go here */}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {rooms.map(room => (
                        <RoomCard key={room.id} room={room} onBook={handleBook} />
                    ))}
                    {rooms.length === 0 && (
                        <div className="col-span-full text-center py-20 glass-panel">
                            <p className="text-gray-400">No rooms available. Click "List Your Property" to add one.</p>
                        </div>
                    )}
                </div>
            </div>

            <Footer />

            {isAddRoomOpen && (
                <AddRoomForm onClose={() => setIsAddRoomOpen(false)} />
            )}

            {selectedRoom && (
                <BookingForm
                    room={selectedRoom}
                    onClose={() => setSelectedRoom(null)}
                />
            )}
        </div>
    );
};

export default Dashboard;
