// src/services/bookingService.js
// FRONTEND ONLY - Mock booking data with localStorage

/**
 * Gets all bookings for a user or all bookings
 */
export const getAllBookings = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const bookings = JSON.parse(localStorage.getItem('app_bookings') || '[]');
            resolve(bookings);
        }, 300);
    });
};

/**
 * Gets all bookings for the currently logged-in user
 */
export const getBookingsByUser = async (email) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const bookings = JSON.parse(localStorage.getItem('app_bookings') || '[]');
            const userBookings = bookings.filter(b => b.userEmail === email);
            resolve(userBookings);
        }, 300);
    });
};

/**
 * Creates a new booking
 */
export const createBooking = async (bookingData) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const bookings = JSON.parse(localStorage.getItem('app_bookings') || '[]');
            
            const newBooking = {
                bookingId: Date.now(),
                ...bookingData,
                bookingDate: new Date().toISOString(),
                status: 'CONFIRMED'
            };
            
            bookings.push(newBooking);
            localStorage.setItem('app_bookings', JSON.stringify(bookings));
            
            resolve(newBooking);
        }, 300);
    });
};

/**
 * Cancels a booking by its ID
 */
export const cancelBooking = async (bookingId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const bookings = JSON.parse(localStorage.getItem('app_bookings') || '[]');
            const index = bookings.findIndex(b => b.bookingId === bookingId);
            
            if (index === -1) {
                reject(new Error('Booking not found'));
                return;
            }
            
            bookings[index].status = 'CANCELLED';
            localStorage.setItem('app_bookings', JSON.stringify(bookings));
            
            resolve({ message: 'Booking cancelled successfully' });
        }, 300);
    });
};

/**
 * Gets a specific booking by ID
 */
export const getBookingById = async (bookingId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const bookings = JSON.parse(localStorage.getItem('app_bookings') || '[]');
            const booking = bookings.find(b => b.bookingId === bookingId);
            
            if (!booking) {
                reject(new Error('Booking not found'));
                return;
            }
            
            resolve(booking);
        }, 300);
    });
};

/**
 * Updates a booking by its ID
 */
export const updateBooking = async (bookingId, updatedData) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const bookings = JSON.parse(localStorage.getItem('app_bookings') || '[]');
            const index = bookings.findIndex(b => b.bookingId === bookingId);
            
            if (index === -1) {
                reject(new Error('Booking not found'));
                return;
            }
            
            bookings[index] = {
                ...bookings[index],
                ...updatedData,
                bookingId: bookingId // Preserve ID
            };
            
            localStorage.setItem('app_bookings', JSON.stringify(bookings));
            resolve(bookings[index]);
        }, 300);
    });
};

/**
 * Deletes a booking by its ID
 */
export const deleteBooking = async (bookingId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const bookings = JSON.parse(localStorage.getItem('app_bookings') || '[]');
            const index = bookings.findIndex(b => b.bookingId === bookingId);
            
            if (index === -1) {
                reject(new Error('Booking not found'));
                return;
            }
            
            const deletedBooking = bookings.splice(index, 1);
            localStorage.setItem('app_bookings', JSON.stringify(bookings));
            
            resolve({ message: 'Booking deleted successfully', booking: deletedBooking[0] });
        }, 300);
    });
};