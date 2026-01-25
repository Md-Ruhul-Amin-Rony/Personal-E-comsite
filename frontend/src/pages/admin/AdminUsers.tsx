import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    roles: string[];
}

const AdminUsers = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`${API_URL}/users`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const assignAdminRole = async (userId: string) => {
        if (!window.confirm('Are you sure you want to grant admin access to this user?')) return;

        try {
            const token = localStorage.getItem('token');
            await axios.post(`http://localhost:5000/api/users/${userId}/assign-role`,
                { role: 'Admin' },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert('Admin role assigned successfully');
            fetchUsers();
        } catch (error: any) {
            alert(error.response?.data?.message || 'Failed to assign admin role');
        }
    };

    const removeAdminRole = async (userId: string) => {
        if (!window.confirm('Are you sure you want to revoke admin access from this user?')) return;

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/users/${userId}/remove-role`, {
                data: { role: 'Admin' },
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Admin role removed successfully');
            fetchUsers();
        } catch (error: any) {
            alert(error.response?.data?.message || 'Failed to remove admin role');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
                <div className="text-xl">Loading users...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-24">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-serif font-bold text-charcoal-900 mb-2">Users Management</h1>
                    <p className="text-gray-600">Manage customer accounts and admin users</p>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Roles</th>
                                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">
                                                {user.firstName} {user.lastName}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{user.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex gap-2">
                                                {user.roles.map((role) => (
                                                    <span key={role} className={`px-3 py-1 text-xs font-medium rounded-full ${role === 'Admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                                                        }`}>
                                                        {role}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            {user.roles.includes('Admin') ? (
                                                <button
                                                    onClick={() => removeAdminRole(user.id)}
                                                    className="text-red-600 hover:text-red-900"
                                                >
                                                    Remove Admin
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => assignAdminRole(user.id)}
                                                    className="text-green-600 hover:text-green-900"
                                                >
                                                    Make Admin
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-8 bg-green-50 border-l-4 border-green-400 p-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-green-700">
                                <strong>How to assign admin role:</strong> Click "Make Admin" button next to any customer account to grant them admin privileges. Admin users can manage products, orders, categories, and other users.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;
