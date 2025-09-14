import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfileTableList = ({ onEdit, onDelete, refreshTrigger }) => {
    const [profileTables, setProfileTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProfileTables();
    }, [refreshTrigger]);

    const fetchProfileTables = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/api/profile-tables');
            setProfileTables(response.data);
            setError('');
        } catch (err) {
            setError('Failed to fetch profile tables');
            console.error('Error fetching profile tables:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this profile table?')) {
            try {
                await axios.delete(`/api/profile-tables/${id}`);
                setProfileTables(profileTables.filter(table => table.id !== id));
            } catch (err) {
                setError('Failed to delete profile table');
                console.error('Error deleting profile table:', err);
            }
        }
    };

    const getStatusBadge = (status) => {
        const statusColors = {
            active: 'success',
            inactive: 'secondary',
            maintenance: 'warning'
        };
        return (
            <span className={`badge bg-${statusColors[status] || 'secondary'}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    const getTypeBadge = (type) => {
        const typeColors = {
            general: 'primary',
            conference: 'info',
            dining: 'success',
            meeting: 'warning',
            study: 'secondary',
            work: 'dark'
        };
        return (
            <span className={`badge bg-${typeColors[type] || 'primary'}`}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
            </span>
        );
    };

    if (loading) return <div className="text-center">Loading profile tables...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;

    return (
        <div className="card" style={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '15px', boxShadow: '0 4px 6px rgba(65, 105, 225, 0.1)'}}>
            <div className="card-header" style={{backgroundColor: '#4169E1', color: 'white', borderRadius: '15px 15px 0 0'}}>
                <h4 style={{fontSize: '20px', margin: 0}}>Profile Tables ({profileTables.length})</h4>
            </div>
            <div className="card-body p-0">
                {profileTables.length === 0 ? (
                    <div className="text-center p-4">
                        <p className="mb-0" style={{fontSize: '18px'}}>No profile tables found. Create your first table!</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover mb-0" style={{fontSize: '16px'}}>
                            <thead style={{backgroundColor: '#f8f9fa'}}>
                                <tr>
                                    <th>Name</th>
                                    <th>Type</th>
                                    <th>Status</th>
                                    <th>Capacity</th>
                                    <th>Location</th>
                                    <th>Created</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {profileTables.map((table) => (
                                    <tr key={table.id}>
                                        <td>
                                            <div>
                                                <strong>{table.name}</strong>
                                                {table.description && (
                                                    <div className="text-muted small">
                                                        {table.description.length > 50 
                                                            ? `${table.description.substring(0, 50)}...` 
                                                            : table.description}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td>{getTypeBadge(table.table_type)}</td>
                                        <td>{getStatusBadge(table.status)}</td>
                                        <td>
                                            <span className="badge bg-info">
                                                {table.capacity} {table.capacity === 1 ? 'person' : 'people'}
                                            </span>
                                        </td>
                                        <td>{table.location || <span className="text-muted">Not specified</span>}</td>
                                        <td>{new Date(table.created_at).toLocaleDateString()}</td>
                                        <td>
                                            <div className="btn-group" role="group">
                                                <button
                                                    className="btn btn-sm btn-outline-primary"
                                                    onClick={() => onEdit(table)}
                                                    title="Edit Table"
                                                >
                                                    <i className="fas fa-edit"></i>
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => handleDelete(table.id)}
                                                    title="Delete Table"
                                                >
                                                    <i className="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfileTableList;
