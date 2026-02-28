import { useState } from 'react';
import UserForm from './UserForm';

const UserList = ({ users, onEdit, onDelete, isLoading }) => {
    const [editingUser, setEditingUser] = useState(null);

    const handleEdit = (user) => {
        setEditingUser(user);
    };

    const handleUpdate = async (userData) => {
        await onEdit(editingUser.id, userData);
        setEditingUser(null);
    };

    if (isLoading && users.length === 0) {
        return <div style={{ textAlign: 'center' }}>Завантаження...</div>;
    }

    return (
        <div>
            {editingUser && (
                <UserForm
                    user={editingUser}
                    onSubmit={handleUpdate}
                    onCancel={() => setEditingUser(null)}
                />
            )}

            <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                {users.map(user => (
                    <div key={user.id} style={{
                        padding: '15px',
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        backgroundColor: 'white'
                    }}>
                        {user.avatar && (
                            <img
                                src={user.avatar}
                                alt={user.name}
                                style={{
                                    width: '100px',
                                    height: '100px',
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    marginBottom: '10px'
                                }}
                            />
                        )}
                        <h3 style={{ margin: '0 0 10px 0' }}>{user.name}</h3>
                        <p style={{ margin: '0 0 15px 0', color: '#666' }}>{user.email}</p>

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button
                                onClick={() => handleEdit(user)}
                                style={{
                                    padding: '5px 10px',
                                    backgroundColor: '#ffc107',
                                    color: 'black',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer'
                                }}
                            >
                                Редагувати
                            </button>
                            <button
                                onClick={() => onDelete(user.id)}
                                style={{
                                    padding: '5px 10px',
                                    backgroundColor: '#dc3545',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer'
                                }}
                            >
                                Видалити
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserList;