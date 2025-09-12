import React, { useState } from 'react';
import ProfileList from './ProfileList';
import ProfileForm from './ProfileForm';

const ProfileManager = () => {
    const [currentView, setCurrentView] = useState('list'); // 'list', 'create', 'edit'
    const [selectedProfile, setSelectedProfile] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const handleCreateNew = () => {
        setSelectedProfile(null);
        setCurrentView('create');
    };

    const handleEdit = (profile) => {
        setSelectedProfile(profile);
        setCurrentView('edit');
    };

    const handleSave = (savedProfile) => {
        setCurrentView('list');
        setSelectedProfile(null);
        // Force refresh of the profile list
        setRefreshKey(prev => prev + 1);
    };

    const handleCancel = () => {
        setCurrentView('list');
        setSelectedProfile(null);
    };

    const handleDelete = (profileId) => {
        // Force refresh of the profile list after deletion
        setRefreshKey(prev => prev + 1);
    };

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
