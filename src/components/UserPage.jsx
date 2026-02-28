import { useUsers } from '../hooks/useUsers';
import UserForm from './UserForm';
import UserList from './UserList';
import { useState } from 'react';

const UserPage = () => {
    const { users, isLoading, error, addUser, editUser, removeUser, refetch } = useUsers();
    const [showForm, setShowForm] = useState(false);

    const handleAddUser = async (userData) => {
        await addUser(userData);
        setShowForm(false);
    };

    if (error) {
        return (
            <div style={{ textAlign: 'center', color: 'red' }}>
                <h2>❌ Помилка</h2>
                <p>{error}</p>
                <button onClick={refetch}>Спробувати знову</button>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
                📋 CRUD для користувачів
            </h1>

            <button
                onClick={() => setShowForm(!showForm)}
                style={{
                    padding: '10px 20px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginBottom: '20px'
                }}
            >
                {showForm ? 'Скасувати' : '+ Додати користувача'}
            </button>

            {showForm && (
                <UserForm
                    onSubmit={handleAddUser}
                    onCancel={() => setShowForm(false)}
                />
            )}

            <UserList
                users={users}
                onEdit={editUser}
                onDelete={removeUser}
                isLoading={isLoading}
            />
        </div>
    );
};

export default UserPage;