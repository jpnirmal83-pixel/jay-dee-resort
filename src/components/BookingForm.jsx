import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { X, Calendar } from 'lucide-react';
import { isWithinInterval, parseISO, areIntervalsOverlapping, addDays, format } from 'date-fns';

const BookingForm = ({ room, onClose }) => {
    const { addBooking, getRoomBookings } = useResort();
    const [formData, setFormData] = useState({
        guestName: '',
        startDate: '',
        endDate: ''
    });
    const [error, setError] = useState('');

    const today = format(new Date(), 'yyyy-MM-dd');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const validateBooking = () => {
        const start = parseISO(formData.startDate);
        const end = parseISO(formData.endDate);

        if (start >= end) {
            setError('End date must be after start date');
            return false;
        }

        const existingBookings = getRoomBookings(room.id);
        const hasConflict = existingBookings.some(booking => {
            const bStart = parseISO(booking.startDate);
            const bEnd = parseISO(booking.endDate);
            return areIntervalsOverlapping({ start, end }, { start: bStart, end: bEnd });
        });

        if (hasConflict) {
            setError('Room is already booked for these dates');
            return false;
        }

        return true;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateBooking()) {
            addBooking({
                roomId: room.id,
                ...formData
            });
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
            <div className="glass-panel w-full max-w-md p-6 relative z-10 animate-in fade-in zoom-in duration-200">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                    <X size={20} />
                </button>

                <h2 className="text-2xl font-bold mb-2">Book Room</h2>
                <p className="text-gray-400 mb-6">{room.name} - ${room.price}/night</p>

                {error && (
                    <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-md mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label>Guest Name</label>
                        <input
                            name="guestName"
                            value={formData.guestName}
                            onChange={handleChange}
                            placeholder="Enter guest name"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label>Check-in</label>
                            <div className="relative">
                                <input
                                    type="date"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    min={today}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label>Check-out</label>
                            <div className="relative">
                                <input
                                    type="date"
                                    name="endDate"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                    min={formData.startDate || today}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button type="submit" className="btn btn-primary w-full">
                            Confirm Booking
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookingForm;
