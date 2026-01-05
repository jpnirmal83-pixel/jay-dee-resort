import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage';

const ResortContext = createContext();

export const useResort = () => useContext(ResortContext);

const INITIAL_ROOMS = [
    { id: '1', name: 'Ocean View Suite', type: 'Suite', price: 250, amenities: ['Wifi', 'AC', 'Sea View'], image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=600' },
    { id: '2', name: 'Garden Deluxe', type: 'Deluxe', price: 150, amenities: ['Wifi', 'Garden Access'], image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=600' },
    { id: '3', name: 'Cozy Single', type: 'Standard', price: 80, amenities: ['Wifi'], image: 'https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&q=80&w=600' },
];

export const ResortProvider = ({ children }) => {
    const [rooms, setRooms] = useState(() => loadData(STORAGE_KEYS.ROOMS, INITIAL_ROOMS));
    const [bookings, setBookings] = useState(() => loadData(STORAGE_KEYS.BOOKINGS, []));

    useEffect(() => {
        saveData(STORAGE_KEYS.ROOMS, rooms);
    }, [rooms]);

    useEffect(() => {
        saveData(STORAGE_KEYS.BOOKINGS, bookings);
    }, [bookings]);

    const addRoom = (roomData) => {
        const newRoom = { ...roomData, id: uuidv4() };
        setRooms([...rooms, newRoom]);
    };

    const deleteRoom = (id) => {
        setRooms(rooms.filter(room => room.id !== id));
    };

    const addBooking = (bookingData) => {
        // Basic validation could happen here or in form
        const newBooking = { ...bookingData, id: uuidv4(), createdAt: new Date().toISOString() };
        setBookings([...bookings, newBooking]);
    };

    const cancelBooking = (id) => {
        setBookings(bookings.filter(booking => booking.id !== id));
    };

    const getRoomBookings = (roomId) => {
        return bookings.filter(b => b.roomId === roomId);
    };

    return (
        <ResortContext.Provider value={{
            rooms,
            bookings,
            addRoom,
            deleteRoom,
            addBooking,
            cancelBooking,
            getRoomBookings
        }}>
            {children}
        </ResortContext.Provider>
    );
};
