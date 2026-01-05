import { isWithinInterval, parseISO, differenceInDays, startOfDay, endOfDay } from 'date-fns';

export const getRoomStatus = (bookings) => {
    const today = new Date();

    // Find current active booking
    const currentBooking = bookings.find(booking => {
        const start = startOfDay(parseISO(booking.startDate));
        const end = endOfDay(parseISO(booking.endDate));
        return isWithinInterval(today, { start, end });
    });

    if (currentBooking) {
        const end = endOfDay(parseISO(currentBooking.endDate));
        const daysLeft = differenceInDays(end, today);
        return {
            status: 'booked',
            daysLeft: daysLeft, // 0 means ends today
            currentBooking
        };
    }

    return { status: 'available' };
};
