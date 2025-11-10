// src/components/UserManagement.jsx
import React, { useState, useEffect } from 'react';
import { getRegularUsers, deleteUser, updateUser } from '../services/userService';
import './UserManagement.css';

const UserManagement = ({ isDarkMode }) => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [editingUserId, setEditingUserId] = useState(null);
    const [editFormData, setEditFormData] = useState({});

    useEffect(() => {
        const fetchUsers = async () => {
            setIsLoading(true);
            setError('');
            try {
                const data = await getRegularUsers();
                setUsers(data);
            } catch (err) {
                setError('Failed to fetch users. Please ensure you are logged in as an admin.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const handleDeleteUser = async (email) => {
        const isConfirmed = window.confirm(`Are you sure you want to delete ${email}? This action cannot be undone.`);
        if (isConfirmed) {
            try {
                await deleteUser(email);
                setMessage('User deleted successfully!');
                setUsers(currentUsers =>
                    currentUsers.filter(u => u.email !== email)
                );
            } catch (err) {
                console.error('Error deleting user:', err);
                setError('Failed to delete the user. Please try again.');
            }
            setTimeout(() => setMessage(''), 3000);
        }
    };

    const handleEditUser = (user) => {
        setEditingUserId(user.userId);
        setEditFormData({
            fullName: user.fullName,
            contactNumber: user.contactNumber
        });
    };

    const handleSaveEdit = async (userEmail) => {
        try {
            await updateUser(userEmail, editFormData);
            setMessage('User updated successfully!');
            setEditingUserId(null);
            setEditFormData({});
            // Refresh users list
            const data = await getRegularUsers();
            setUsers(data);
        } catch (err) {
            console.error('Error updating user:', err);
            setError('Failed to update the user. Please try again.');
        }
        setTimeout(() => setMessage(''), 3000);
    };

    const handleCancelEdit = () => {
        setEditingUserId(null);
        setEditFormData({});
    };

    return (
        <div className={`user-management ${isDarkMode ? 'dark' : ''}`}>
            <h2>Registered Users</h2>
            
            {isLoading && <p>Loading users...</p>}
            {error && <p className="error-message">{error}</p>}
            {message && <p className="success-message">{message}</p>}

            <div className="user-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>User ID</th>
                            <th>Full Name</th>
                            <th>Email</th>
                            <th>Contact Number</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length > 0 ? (
                            users.map((user) => (
                                <tr key={user.userId}>
                                    <td>{user.userId}</td>
                                    
                                    {editingUserId === user.userId ? (
                                        <>
                                            <td>
                                                <input 
                                                    type="text" 
                                                    value={editFormData.fullName} 
                                                    onChange={(e) => setEditFormData({...editFormData, fullName: e.target.value})}
                                                    className="edit-input"
                                                />
                                            </td>
                                            <td>{user.email}</td>
                                            <td>
                                                <input 
                                                    type="text" 
                                                    value={editFormData.contactNumber} 
                                                    onChange={(e) => setEditFormData({...editFormData, contactNumber: e.target.value})}
                                                    className="edit-input"
                                                />
                                            </td>
                                            <td><span className="role-badge">{user.userRole}</span></td>
                                            <td className="actions-cell">
                                                <button onClick={() => handleSaveEdit(user.email)} className="save-btn">Save</button>
                                                <button onClick={handleCancelEdit} className="cancel-btn">Cancel</button>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td>{user.fullName}</td>
                                            <td>{user.email}</td>
                                            <td>{user.contactNumber}</td>
                                            <td><span className="role-badge">{user.userRole}</span></td>
                                            <td className="actions-cell">
                                                <button onClick={() => handleEditUser(user)} className="edit-btn">Edit</button>
                                                <button onClick={() => handleDeleteUser(user.email)} className="delete-btn">Delete</button>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6">No users found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;