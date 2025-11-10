// src/services/userService.js
// FRONTEND ONLY - Mock user data with localStorage

/**
 * Gets all regular users (mock data)
 */
export const getRegularUsers = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const users = JSON.parse(localStorage.getItem('app_users') || '[]');
            const regularUsers = users
                .filter(u => u.userRole === 'USER')
                .map(u => ({
                    userId: u.id,
                    fullName: u.fullName,
                    email: u.email,
                    contactNumber: u.contactNumber,
                    userRole: u.userRole
                }));
            resolve(regularUsers);
        }, 300);
    });
};

/**
 * Gets all admin users (mock data)
 */
export const getAdmins = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const users = JSON.parse(localStorage.getItem('app_users') || '[]');
            const admins = users
                .filter(u => u.userRole === 'ADMIN')
                .map(u => ({
                    userId: u.id,
                    fullName: u.fullName,
                    email: u.email,
                    contactNumber: u.contactNumber,
                    userRole: u.userRole
                }));
            resolve(admins);
        }, 300);
    });
};

/**
 * Gets all users
 */
export const getAllUsers = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const users = JSON.parse(localStorage.getItem('app_users') || '[]');
            const allUsers = users.map(u => ({
                userId: u.id,
                fullName: u.fullName,
                email: u.email,
                contactNumber: u.contactNumber,
                userRole: u.userRole
            }));
            resolve(allUsers);
        }, 300);
    });
};

/**
 * Gets a specific user by email
 */
export const getUserByEmail = async (email) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const users = JSON.parse(localStorage.getItem('app_users') || '[]');
            const user = users.find(u => u.email === email);
            
            if (!user) {
                reject(new Error('User not found'));
                return;
            }
            
            resolve({
                userId: user.id,
                fullName: user.fullName,
                email: user.email,
                contactNumber: user.contactNumber,
                userRole: user.userRole
            });
        }, 300);
    });
};

/**
 * Updates a user by email
 */
export const updateUser = async (email, updatedData) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const users = JSON.parse(localStorage.getItem('app_users') || '[]');
            const index = users.findIndex(u => u.email === email);
            
            if (index === -1) {
                reject(new Error('User not found'));
                return;
            }
            
            users[index] = {
                ...users[index],
                ...updatedData,
                email: email // Preserve email
            };
            
            localStorage.setItem('app_users', JSON.stringify(users));
            resolve({
                userId: users[index].id,
                fullName: users[index].fullName,
                email: users[index].email,
                contactNumber: users[index].contactNumber,
                userRole: users[index].userRole
            });
        }, 300);
    });
};

/**
 * Deletes a user by email
 */
export const deleteUser = async (email) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const users = JSON.parse(localStorage.getItem('app_users') || '[]');
            const index = users.findIndex(u => u.email === email);
            
            if (index === -1) {
                reject(new Error('User not found'));
                return;
            }
            
            const deletedUser = users.splice(index, 1);
            localStorage.setItem('app_users', JSON.stringify(users));
            
            resolve({ message: 'User deleted successfully', user: deletedUser[0] });
        }, 300);
    });
};