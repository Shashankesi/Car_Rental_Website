// src/services/authService.js
// FRONTEND ONLY - Mock authentication with localStorage

// Mock user database with Indian names and phone numbers
const MOCK_USERS = [
    {
        id: '1',
        fullName: 'हरीश कुमार (Harish Kumar)',
        email: 'harish@gmail.com',
        password: 'harish123',
        contactNumber: '+91-9876543210',
        address: 'नई दिल्ली, भारत',
        userRole: 'ADMIN'
    },
    {
        id: '2',
        fullName: 'राज कुमार (Raj Kumar)',
        email: 'raj@gmail.com',
        password: 'raj123',
        contactNumber: '+91-9876543211',
        address: 'मुंबई, महाराष्ट्र, भारत',
        userRole: 'USER'
    },
    {
        id: '3',
        fullName: 'प्रिया सिंह (Priya Singh)',
        email: 'priya@gmail.com',
        password: 'priya123',
        contactNumber: '+91-9876541230',
        address: 'बेंगलुरु, कर्नाटक, भारत',
        userRole: 'USER'
    },
    {
        id: '4',
        fullName: 'अमित पटेल (Amit Patel)',
        email: 'amit@gmail.com',
        password: 'amit123',
        contactNumber: '+91-9988776655',
        address: 'अहमदाबाद, गुजरात, भारत',
        userRole: 'USER'
    },
    {
        id: '5',
        fullName: 'निशा शर्मा (Nisha Sharma)',
        email: 'nisha@gmail.com',
        password: 'nisha123',
        contactNumber: '+91-9876543212',
        address: 'जयपुर, राजस्थान, भारत',
        userRole: 'USER'
    },
    {
        id: '6',
        fullName: 'विजय सिंह (Vijay Singh)',
        email: 'admin@gmail.com',
        password: 'admin123',
        contactNumber: '+91-9999999999',
        address: 'कोलकाता, पश्चिम बंगाल, भारत',
        userRole: 'ADMIN'
    }
];

// Demo token generator
const generateToken = (email, role) => {
    return btoa(JSON.stringify({ email, role, timestamp: Date.now() }));
};

export const registerUser = async (userData) => {
    // Simulate network delay
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Check if user already exists
            if (MOCK_USERS.find(u => u.email === userData.email)) {
                reject(new Error('User already exists with this email.'));
                return;
            }
            
            // Add new user
            const newUser = {
                id: String(MOCK_USERS.length + 1),
                ...userData,
                userRole: userData.userRole || 'USER'
            };
            MOCK_USERS.push(newUser);
            
            // Store in localStorage
            const users = JSON.parse(localStorage.getItem('app_users') || '[]');
            users.push(newUser);
            localStorage.setItem('app_users', JSON.stringify(users));
            
            resolve('Registration successful. Please login.');
        }, 500);
    });
};

export const loginUser = async (credentials) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Initialize localStorage with mock users if empty
            const savedUsers = JSON.parse(localStorage.getItem('app_users') || '[]');
            if (savedUsers.length === 0) {
                localStorage.setItem('app_users', JSON.stringify(MOCK_USERS));
                // Also initialize demo bookings
                const demoBookings = [
                    {
                        bookingId: 1,
                        userEmail: 'john@example.com',
                        vehicleId: 1,
                        fromDate: '2025-11-15',
                        toDate: '2025-11-18',
                        totalFare: 4500,
                        status: 'CONFIRMED',
                        bookingDate: new Date().toISOString()
                    },
                    {
                        bookingId: 2,
                        userEmail: 'john@example.com',
                        vehicleId: 2,
                        fromDate: '2025-12-01',
                        toDate: '2025-12-05',
                        totalFare: 12000,
                        status: 'CONFIRMED',
                        bookingDate: new Date().toISOString()
                    },
                    {
                        bookingId: 3,
                        userEmail: 'priya@gmail.com',
                        vehicleId: 3,
                        fromDate: '2025-11-20',
                        toDate: '2025-11-22',
                        totalFare: 3000,
                        status: 'CONFIRMED',
                        bookingDate: new Date().toISOString()
                    },
                    {
                        bookingId: 4,
                        userEmail: 'rajesh@gmail.com',
                        vehicleId: 4,
                        fromDate: '2025-11-25',
                        toDate: '2025-11-30',
                        totalFare: 25000,
                        status: 'CONFIRMED',
                        bookingDate: new Date().toISOString()
                    },
                    {
                        bookingId: 5,
                        userEmail: 'sophia@gmail.com',
                        vehicleId: 1,
                        fromDate: '2025-11-12',
                        toDate: '2025-11-14',
                        totalFare: 3000,
                        status: 'CONFIRMED',
                        bookingDate: new Date().toISOString()
                    }
                ];
                localStorage.setItem('app_bookings', JSON.stringify(demoBookings));
            }
            
            const allUsers = [...MOCK_USERS, ...savedUsers];
            
            // Find user with matching credentials
            const user = allUsers.find(u => 
                u.email.toLowerCase() === credentials.email.toLowerCase() && 
                u.password === credentials.password
            );
            
            if (!user) {
                reject(new Error('Invalid email or password.'));
                return;
            }
            
            // Generate token and return
            const token = generateToken(user.email, user.userRole);
            resolve({
                role: user.userRole,
                token: token,
                email: user.email,
                fullName: user.fullName
            });
        }, 500);
    });
};

export const getUserByEmail = async (email) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const savedUsers = JSON.parse(localStorage.getItem('app_users') || '[]');
            const allUsers = [...MOCK_USERS, ...savedUsers];
            
            const user = allUsers.find(u => u.email === email);
            if (!user) {
                reject(new Error('User not found.'));
                return;
            }
            
            resolve({
                userId: user.id,
                email: user.email,
                fullName: user.fullName,
                contactNumber: user.contactNumber,
                address: user.address,
                userRole: user.userRole
            });
        }, 300);
    });
};
