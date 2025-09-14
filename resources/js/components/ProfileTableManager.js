import React, { useState } from 'react';
import ProfileTableForm from './ProfileTableForm';
import ProfileTableList from './ProfileTableList';

const ProfileTableManager = () => {
    const [currentView, setCurrentView] = useState('list');
    const [selectedTable, setSelectedTable] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const handleCreateNew = () => {
        setSelectedTable(null);
        setCurrentView('form');
    };

    const handleEdit = (table) => {
        setSelectedTable(table);
        setCurrentView('form');
    };

    const handleSave = (savedTable) => {
        setCurrentView('list');
        setSelectedTable(null);
        setRefreshTrigger(prev => prev + 1); // Trigger refresh of the list
    };

    const handleCancel = () => {
        setCurrentView('list');
        setSelectedTable(null);
    };

    return (
        <div className="container-fluid mt-4">
            {currentView === 'list' ? (
                <div>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h2 style={{color: '#4169E1', fontSize: '28px'}}>Profile Table Management</h2>
                        <button 
                            className="btn btn-lg"
                            onClick={handleCreateNew}
                            style={{backgroundColor: '#4169E1', color: 'white', border: 'none', fontSize: '18px'}}
                        >
                            <i className="fas fa-plus me-2"></i>
                            Create New Table
                        </button>
                    </div>
                    <ProfileTableList 
                        onEdit={handleEdit}
                        refreshTrigger={refreshTrigger}
                    />
                </div>
            ) : (
                <ProfileTableForm 
                    profileTable={selectedTable}
                    onSave={handleSave}
                    onCancel={handleCancel}
                />
            )}
        </div>
    );
};

export default ProfileTableManager;
