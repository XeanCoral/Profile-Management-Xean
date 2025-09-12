import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProfileList from './ProfileList';
import ProfileForm from './ProfileForm';

const ProfileManager = () => {
    const [currentView, setCurrentView] = useState('list'); // 'list', 'create', 'edit'
    const [selectedProfile, setSelectedProfile] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);
    const [error, setError] = useState(null);
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    const handleCreateNew = () => {
        setSelectedProfile(null);
        setCurrentView('create');
    };

    const handleEdit = (profile) => {
        setSelectedProfile(profile);
        setCurrentView('edit');
    };

    // Fetch all profiles
    const fetchProfiles = async () => {
        try {
            const response = await axios.get('/api/profiles');
            return response.data;
        } catch (error) {
            setError('Failed to fetch profiles: ' + error.message);
            return [];
        }
    };

    // Create new profile
    const createProfile = async (profileData) => {
        try {
            const response = await axios.post('/api/register', profileData);
            setRefreshKey(prev => prev + 1);
            return response.data;
        } catch (error) {
            setError('Failed to create profile: ' + error.message);
            throw error;
        }
    };

    // Update existing profile
    const updateProfile = async (id, profileData) => {
        try {
            const response = await axios.put(`/api/profiles/${id}`, profileData);
            setRefreshKey(prev => prev + 1);
            return response.data;
        } catch (error) {
            setError('Failed to update profile: ' + error.message);
            throw error;
        }
    };

    // Delete profile
    const handleDelete = async (profileId) => {
        try {
            if (!isOnline) {
                throw new Error('Cannot delete profile while offline');
            }
            await axios.delete(`/api/profiles/${profileId}`);
            setRefreshKey(prev => prev + 1);
            setError(null);
        } catch (error) {
            setError('Failed to delete profile: ' + error.message);
        }
    };

    // Modified handleSave to use create/update operations
    const handleSave = async (savedProfile) => {
        try {
            if (!isOnline) {
                throw new Error('Cannot save changes while offline');
            }

            if (selectedProfile) {
                await updateProfile(selectedProfile.id, savedProfile);
            } else {
                await createProfile(savedProfile);
            }

            setCurrentView('list');
            setSelectedProfile(null);
            setError(null);
        } catch (error) {
            setError(error.message);
        }
    };

    const handleCancel = () => {
        setCurrentView('list');
        setSelectedProfile(null);
    };

    // Add useEffect to fetch profiles when component mounts
    useEffect(() => {
        if (isOnline && currentView === 'list') {
            fetchProfiles();
        }
    }, [currentView, isOnline, refreshKey]);

    return (
        <div className="min-vh-100" style={{background: 'linear-gradient(135deg, #4169E1 0%, #ffffff 100%)'}}>
            <nav className="navbar navbar-expand-lg navbar-dark" style={{backgroundColor: '#4169E1'}}>
                <div className="container">
                    <span className="navbar-brand" style={{fontSize: '20px'}}>Profile Management Xean</span>
                    <div className="navbar-nav ms-auto">
                        <button 
                            className={`btn ${currentView === 'list' ? 'btn-light' : 'btn-outline-light'} me-2`}
                            onClick={() => setCurrentView('list')}
                            style={{fontSize: '20px'}}
                        >
                            View All Profiles
                        </button>
                        <button 
                            className={`btn ${currentView === 'create' ? 'btn-light' : 'btn-outline-light'}`}
                            onClick={handleCreateNew}
                            style={{fontSize: '20px'}}
                        >
                            Create New Profile
                        </button>
                    </div>
                </div>
            </nav>

            <main className="py-4">
                {currentView === 'list' && (
                    <ProfileList 
                        key={refreshKey}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}
                
                {(currentView === 'create' || currentView === 'edit') && (
                    <ProfileForm 
                        profile={selectedProfile}
                        onSave={handleSave}
                        onCancel={handleCancel}
                    />
                )}
            </main>

        </div>
    );
};

export default ProfileManager;
