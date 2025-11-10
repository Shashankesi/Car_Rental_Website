// src/services/carService.js
// FRONTEND ONLY - Mock car data with localStorage

// Initial demo vehicles
const MOCK_VEHICLES = [
    {
        vehicleID: 1,
        vehicleName: 'Honda City',
        brand: 'Honda',
        model: 'City 2024',
        dailyRate: 1500,
        pictureUrl: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=300&fit=crop',
        regNumber: 'DL01AB1234',
        isAvailable: 'Yes'
    },
    {
        vehicleID: 2,
        vehicleName: 'Toyota Fortuner',
        brand: 'Toyota',
        model: 'Fortuner 4x4',
        dailyRate: 3500,
        pictureUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&h=300&fit=crop',
        regNumber: 'DL02CD5678',
        isAvailable: 'Yes'
    },
    {
        vehicleID: 3,
        vehicleName: 'Maruti Swift',
        brand: 'Maruti',
        model: 'Swift VXi',
        dailyRate: 1200,
        pictureUrl: 'https://images.unsplash.com/photo-1552345386-bbeb15e8e59e?w=500&h=300&fit=crop',
        regNumber: 'HR26EF9012',
        isAvailable: 'Yes'
    },
    {
        vehicleID: 4,
        vehicleName: 'BMW X5',
        brand: 'BMW',
        model: 'X5 M Sport',
        dailyRate: 8000,
        pictureUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&h=300&fit=crop',
        regNumber: 'DL03GH3456',
        isAvailable: 'Yes'
    }
];

// Get or initialize vehicle data from localStorage
const getVehiclesFromStorage = () => {
    const stored = localStorage.getItem('app_vehicles');
    if (stored) {
        return JSON.parse(stored);
    }
    // Initialize with mock data
    localStorage.setItem('app_vehicles', JSON.stringify(MOCK_VEHICLES));
    return MOCK_VEHICLES;
};

const saveVehiclesToStorage = (vehicles) => {
    localStorage.setItem('app_vehicles', JSON.stringify(vehicles));
};

/**
 * Fetches all vehicles
 */
export const getAllVehicles = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(getVehiclesFromStorage());
        }, 300);
    });
};

/**
 * Adds a new vehicle
 */
export const addCar = async (carData) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const vehicles = getVehiclesFromStorage();
            
            // Check if vehicleID already exists
            if (vehicles.find(v => v.vehicleID === carData.vehicleID)) {
                reject(new Error('Vehicle ID already exists'));
                return;
            }
            
            // Add new vehicle
            vehicles.push(carData);
            saveVehiclesToStorage(vehicles);
            
            resolve(carData);
        }, 300);
    });
};

/**
 * Updates an existing vehicle
 */
export const updateCar = async (id, carData) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const vehicles = getVehiclesFromStorage();
            const index = vehicles.findIndex(v => v.vehicleID === id);
            
            if (index === -1) {
                reject(new Error('Vehicle not found'));
                return;
            }
            
            vehicles[index] = { ...vehicles[index], ...carData, vehicleID: id };
            saveVehiclesToStorage(vehicles);
            
            resolve(vehicles[index]);
        }, 300);
    });
};

/**
 * Deletes a vehicle
 */
export const deleteCar = async (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const vehicles = getVehiclesFromStorage();
            const index = vehicles.findIndex(v => v.vehicleID === id);
            
            if (index === -1) {
                reject(new Error('Vehicle not found'));
                return;
            }
            
            vehicles.splice(index, 1);
            saveVehiclesToStorage(vehicles);
            
            resolve({ message: 'Vehicle deleted successfully' });
        }, 300);
    });
};

/**
 * Creates a booking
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