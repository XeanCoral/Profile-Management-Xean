import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfileList = ({ onEdit, onDelete }) => {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProfiles();
    }, []);

    const fetchProfiles = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/api/profiles');
            setProfiles(response.data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch profiles');
            console.error('Error fetching profiles:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (profileId) => {
        if (window.confirm('Are you sure you want to delete this profile?')) {
            try {
                await axios.delete(`/api/profiles/${profileId}`);
                setProfiles(profiles.filter(profile => profile.id !== profileId));
                if (onDelete) onDelete(profileId);
            } catch (err) {
                setError('Failed to delete profile');
                console.error('Error deleting profile:', err);
            }
        }
    };

    if (loading) return <div className="text-center p-4">Loading profiles...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;

    return (
        <div className="container-fluid mt-4" style={{backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '10px', padding: '20px', margin: '20px auto'}}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 style={{fontSize: '20px'}}>Profile List</h2>
                <button 
                    className="btn"
                    onClick={() => window.location.reload()}
                    style={{fontSize: '20px', backgroundColor: '#4169E1', color: 'white', border: 'none'}}
                >
                    Refresh
                </button>
            </div>
            
            {profiles.length === 0 ? (
                <div className="alert alert-info">No profiles found. Create your first profile!</div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-striped table-hover" style={{fontSize: '22px'}}>
                        <thead style={{backgroundColor: '#4169E1', color: 'white'}}>
                            <tr>
                                <th scope="col">First Name</th>
                                <th scope="col">Last Name</th>
                                <th scope="col">Email</th>
                                <th scope="col">Phone</th>
                                <th scope="col">Address</th>
                                <th scope="col">City</th>
                                <th scope="col">State</th>
                                <th scope="col">Zip Code</th>
                                <th scope="col">Country</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {profiles.map(profile => (
                                <tr key={profile.id}>
                                    <td className="fw-medium">{profile.fname}</td>
                                    <td className="fw-medium">{profile.lname}</td>
                                    <td>
                                        <a href={`mailto:${profile.email}`} className="text-decoration-none">
                                            {profile.email}
                                        </a>
                                    </td>
                                    <td>
                                        <a href={`tel:${profile.phone}`} className="text-decoration-none">
                                            {profile.phone}
                                        </a>
                                    </td>
                                    <td>{profile.address}</td>
                                    <td>{profile.city}</td>
                                    <td>{profile.state}</td>
                                    <td>{profile.zip_code}</td>
                                    <td>{profile.country}</td>
                                    <td>
                                        <div className="btn-group" role="group">
                                            <button 
                                                className="btn btn-sm"
                                                onClick={() => onEdit && onEdit(profile)}
                                                title="Edit Profile"
                                                style={{backgroundColor: '#4169E1', color: 'white', border: 'none', marginRight: '5px', fontSize: '20px'}}
                                            >
                                                <i className="fas fa-edit"></i> Edit
                                            </button>
                                            <button 
                                                className="btn btn-sm"
                                                onClick={() => handleDelete(profile.id)}
                                                title="Delete Profile"
                                                style={{backgroundColor: '#dc3545', color: 'white', border: 'none', fontSize: '20px'}}
                                            >
                                                <i className="fas fa-trash"></i> Delete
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
    );
};

export default ProfileList;
