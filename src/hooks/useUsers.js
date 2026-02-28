import { useState, useEffect, useCallback } from 'react';
import { getUsers, createUser, updateUser, deleteUser } from '../api/users.api';

export const useUsers = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchUsers = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await getUsers();
            setUsers(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const addUser = async (userData) => {
        setIsLoading(true);
        setError(null);
        try {
            const newUser = await createUser(userData);
            setUsers(prev => [...prev, newUser]);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const editUser = async (id, userData) => {
        setIsLoading(true);
        setError(null);
        try {
            const updatedUser = await updateUser(id, userData);
            setUsers(prev => prev.map(user => user.id === id ? updatedUser : user));
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const removeUser = async (id) => {
        setIsLoading(true);
        setError(null);
        try {
            await deleteUser(id);
            setUsers(prev => prev.filter(user => user.id !== id));
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return {
        users,
        isLoading,
        error,
        addUser,
        editUser,
        removeUser,
        refetch: fetchUsers
    };
};