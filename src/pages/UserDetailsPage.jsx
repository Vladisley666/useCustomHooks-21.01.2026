import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUsers } from '../hooks/useUsers';
import UserForm from '../components/UserForm';

const UserDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { fetchUserById, editUser, removeUser, isLoading, error } = useUsers();
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const data = await fetchUserById(id);
                setUser(data);
            } catch (err) {
                console.error('Failed to load user:', err);
            }
        };
        loadUser();
    }, [id, fetchUserById]);

    const handleEdit = async (userData) => {
        try {
            const updated = await editUser(id, userData);
            setUser(updated);
            setIsEditing(false);
        } catch (err) {
            console.error('Failed to update user:', err);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Ви впевнені, що хочете видалити цього користувача?')) {
            try {
                await removeUser(id);
                navigate('/');
            } catch (err) {
                console.error('Failed to delete user:', err);
            }
        }
    };

    if (isLoading && !user) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>Завантаження...</div>;
    }

    if (error) {
        return <div style={{ textAlign: 'center', color: 'red' }}>Помилка: {error}</div>;
    }

    if (!user) {
        return <div style={{ textAlign: 'center' }}>Користувача не знайдено</div>;
    }

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            <button
                onClick={() => navigate('/')}
                style={{
                    padding: '8px 16px',
                    marginBottom: '20px',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                ← Назад до списку
            </button>

            {isEditing ? (
                <UserForm
                    user={user}
                    onSubmit={handleEdit}
                    onCancel={() => setIsEditing(false)}
                />
            ) : (
                <div style={{
                    padding: '20px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    backgroundColor: '#f9f9f9'
                }}>
                    {user.avatar && (
                        <img
                            src={user.avatar}
                            alt={user.name}
                            style={{
                                width: '150px',
                                height: '150px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                marginBottom: '20px'
                            }}
                        />
                    )}
                    <h2>{user.name}</h2>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Телефон:</strong> {user.phone}</p>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                        <button
                            onClick={() => setIsEditing(true)}
                            style={{
                                padding: '10px 20px',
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
                            onClick={handleDelete}
                            style={{
                                padding: '10px 20px',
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
            )}
        </div>
    );
};

export default UserDetailsPage;