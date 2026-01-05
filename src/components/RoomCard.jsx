import React from 'react';
import { useResort } from '../context/ResortContext';
import { getRoomStatus } from '../utils/bookingUtils';
import { Wifi, Home, DollarSign, Calendar, Clock } from 'lucide-react';

const RoomCard = ({ room, onBook }) => {
    const { getRoomBookings } = useResort();
    const bookings = getRoomBookings(room.id);
    const { status, daysLeft } = getRoomStatus(bookings);

    const isBooked = status === 'booked';

    return (
        <div className="glass-panel overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3">
                    {isBooked ? (
                        <span className="bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                            <Clock size={12} />
                            Booked ({daysLeft} days left)
                        </span>
                    ) : (
                        <span className="bg-gradient-to-r from-emerald-400 to-green-500 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                            Available
                        </span>
                    )}
                </div>
            </div>

            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white">{room.name}</h3>
                    <span className="text-lg font-semibold text-emerald-400">${room.price}</span>
                </div>

                <p className="text-gray-400 text-sm mb-4 flex items-center gap-2">
                    <Home size={14} /> {room.type}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {room.amenities?.map((amenity, idx) => (
                        <span key={idx} className="bg-white/10 text-gray-300 text-xs px-2 py-1 rounded-md flex items-center gap-1">
                            {amenity === 'Wifi' && <Wifi size={10} />}
                            {amenity}
                        </span>
                    ))}
                </div>

                <button
                    onClick={() => onBook(room)}
                    className={`w-full btn ${isBooked ? 'btn-secondary opacity-50 cursor-not-allowed' : 'btn-primary'}`}
                    disabled={isBooked}
                >
                    {isBooked ? 'Occupied' : 'Book Now'}
                </button>
            </div>
        </div>
    );
};

export default RoomCard;
