import { useState, useEffect, useCallback } from 'react';
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../api/users.api';

export const useUsers = () => {
    const [users, setUsers] = useState([]);
    const [singleUser, setSingleUser] = useState(null);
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

    const fetchUserById = async (id) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await getUserById(id);
            setSingleUser(data);
            return data;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const addUser = async (userData) => {
        setIsLoading(true);
        setError(null);
        try {
            const newUser = await createUser(userData);
            setUsers(prev => [...prev, newUser]);
            return newUser;
        } catch (err) {
            setError(err.message);
            throw err;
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
            if (singleUser?.id === id) setSingleUser(updatedUser);
            return updatedUser;
        } catch (err) {
            setError(err.message);
            throw err;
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
            if (singleUser?.id === id) setSingleUser(null);
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return {
        users,
        singleUser,
        isLoading,
        error,
        fetchUsers,
        fetchUserById,
        addUser,
        editUser,
        removeUser
    };
};