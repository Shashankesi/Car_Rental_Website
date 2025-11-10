// src/components/MyBookings.jsx
import React, { useState, useEffect } from 'react';
import { getBookingsByUser, cancelBooking, updateBooking, deleteBooking } from '../services/bookingService';
import { getAllVehicles } from '../services/carService';
import './MyBookings.css';

const MyBookings = ({ isDarkMode }) => {
    const [enrichedBookings, setEnrichedBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [editingBookingId, setEditingBookingId] = useState(null);
    const [editFormData, setEditFormData] = useState({});

    const fetchAndCombineData = async () => {
        setIsLoading(true);
        try {
            const userEmail = localStorage.getItem('userEmail');
            if (!userEmail) throw new Error("User not logged in.");

            const [bookingsData, vehiclesData] = await Promise.all([
                getBookingsByUser(userEmail),
                getAllVehicles()
            ]);

            const vehiclesMap = new Map(vehiclesData.map(v => [v.vehicleID, v]));

            const combinedData = bookingsData.map(booking => ({
                ...booking,
                vehicle: vehiclesMap.get(booking.vehicleId) || null
            }));

            setEnrichedBookings(combinedData);
        } catch (err) {
            setError(err.message || 'Failed to fetch your bookings.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAndCombineData();
    }, []);

    const handleCancelBooking = async (bookingId) => {
        const isConfirmed = window.confirm("Are you sure you want to cancel this booking? This action cannot be undone.");
        if (isConfirmed) {
            try {
                await cancelBooking(bookingId);
                setMessage('Booking cancelled successfully!');
                setEnrichedBookings(currentBookings =>
                    currentBookings.filter(b => b.bookingId !== bookingId)
                );
            } catch (error) {
                console.error('Error cancelling booking:', error);
                setError('Failed to cancel the booking. Please try again.');
            }
            setTimeout(() => setMessage(''), 3000);
        }
    };

    const handleDeleteBooking = async (bookingId) => {
        const isConfirmed = window.confirm("Are you sure you want to permanently delete this booking? This action cannot be undone.");
        if (isConfirmed) {
            try {
                await deleteBooking(bookingId);
                setMessage('Booking deleted successfully!');
                setEnrichedBookings(currentBookings =>
                    currentBookings.filter(b => b.bookingId !== bookingId)
                );
            } catch (error) {
                console.error('Error deleting booking:', error);
                setError('Failed to delete the booking. Please try again.');
            }
            setTimeout(() => setMessage(''), 3000);
        }
    };

    const handleEditBooking = (booking) => {
        setEditingBookingId(booking.bookingId);
        setEditFormData({
            fromDate: booking.fromDate,
            toDate: booking.toDate
        });
    };

    const handleSaveEdit = async (bookingId) => {
        try {
            await updateBooking(bookingId, editFormData);
            setMessage('Booking updated successfully!');
            setEditingBookingId(null);
            setEditFormData({});
            await fetchAndCombineData();
        } catch (error) {
            console.error('Error updating booking:', error);
            setError('Failed to update the booking. Please try again.');
        }
        setTimeout(() => setMessage(''), 3000);
    };

    const handleCancelEdit = () => {
        setEditingBookingId(null);
        setEditFormData({});
    };

    return (
        <div className={`my-bookings-page ${isDarkMode ? 'dark' : ''}`}>
            <header className="my-bookings-header">
                <h1>My Bookings</h1>
                <p>Here is a list of all your past and upcoming vehicle rentals.</p>
            </header>

            {isLoading && <p className="loading-message">Loading your bookings...</p>}
            {error && <p className="error-message">{error}</p>}
            {message && <p className="success-message">{message}</p>}

            <div className="bookings-list-container">
                {!isLoading && !error && enrichedBookings.length === 0 ? (
                    <p className="loading-message">You have no bookings yet.</p>
                ) : (
                    enrichedBookings.map((booking) => {

                        return (
                            <div key={booking.bookingId} className="booking-card-rich">
                                <div className="booking-card-image-wrapper">
                                    {booking.vehicle ? (
                                        <img 
                                            src={booking.vehicle.pictureUrl} 
                                            alt={booking.vehicle.vehicleName} 
                                            className="booking-card-image" 
                                        />
                                    ) : (
                                        <div className="image-placeholder">No Image</div>
                                    )}
                                </div>
                                <div className="booking-card-details">
                                    <h3 className="booking-vehicle-name">
                                        {booking.vehicle ? booking.vehicle.vehicleName : 'Vehicle not found'}
                                    </h3>
                                    <p><strong>Booking ID:</strong> {booking.bookingId}</p>
                                    
                                    {editingBookingId === booking.bookingId ? (
                                        <div className="edit-form">
                                            <p>
                                                <strong>From Date:</strong>
                                                <input 
                                                    type="date" 
                                                    value={editFormData.fromDate} 
                                                    onChange={(e) => setEditFormData({...editFormData, fromDate: e.target.value})}
                                                />
                                            </p>
                                            <p>
                                                <strong>To Date:</strong>
                                                <input 
                                                    type="date" 
                                                    value={editFormData.toDate} 
                                                    onChange={(e) => setEditFormData({...editFormData, toDate: e.target.value})}
                                                />
                                            </p>
                                        </div>
                                    ) : (
                                        <p><strong>Rental Period:</strong> {new Date(booking.fromDate).toLocaleDateString()} to {new Date(booking.toDate).toLocaleDateString()}</p>
                                    )}
                                    
                                    <p className="booking-total-fare">
                                        <strong>Total Fare:</strong> ₹{booking.totalFare.toLocaleString()}
                                    </p>
                                    <p><strong>Status:</strong> <span className={`status-badge ${booking.status?.toLowerCase()}`}>{booking.status}</span></p>
                                    
                                    <div className="booking-actions">
                                        {editingBookingId === booking.bookingId ? (
                                            <>
                                                <button
                                                    onClick={() => handleSaveEdit(booking.bookingId)}
                                                    className="save-edit-btn"
                                                >
                                                    Save Changes
                                                </button>
                                                <button
                                                    onClick={handleCancelEdit}
                                                    className="cancel-edit-btn"
                                                >
                                                    Cancel Edit
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button
                                                    onClick={() => handleEditBooking(booking)}
                                                    className="edit-booking-btn"
                                                    disabled={booking.status === 'CANCELLED'}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleCancelBooking(booking.bookingId)}
                                                    className="cancel-booking-btn"
                                                    disabled={booking.status === 'CANCELLED'}
                                                    title="Change status to CANCELLED"
                                                >
                                                    Cancel Booking
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteBooking(booking.bookingId)}
                                                    className="delete-booking-btn"
                                                >
                                                    Delete
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default MyBookings;
