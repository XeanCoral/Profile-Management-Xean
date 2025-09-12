import React, { useState } from 'react';
import DashboardList from './DashboardList';
import DashboardForm from './DashboardForm';

const DashboardManager = () => {
    const [currentView, setCurrentView] = useState('list'); // 'list', 'create', 'edit'
    const [selectedDashboard, setSelectedDashboard] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const handleCreateNew = () => {
        setSelectedDashboard(null);
        setCurrentView('create');
    };

    const handleEdit = (dashboard) => {
        setSelectedDashboard(dashboard);
        setCurrentView('edit');
    };

    const handleSave = (savedDashboard) => {
        setCurrentView('list');
        setSelectedDashboard(null);
        // Force refresh of the dashboard list
        setRefreshKey(prev => prev + 1);
    };

    const handleCancel = () => {
        setCurrentView('list');
        setSelectedDashboard(null);
    };

    const handleDelete = (dashboardId) => {
        // Force refresh of the dashboard list after deletion
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="min-vh-100" style={{background: 'linear-gradient(135deg, #4169E1 0%, #ffffff 100%)'}}>
            <nav className="navbar navbar-expand-lg navbar-dark" style={{backgroundColor: '#4169E1'}}>
                <div className="container">
                    <span className="navbar-brand" style={{fontSize: '20px'}}>Dashboard Management Xean</span>
                    <div className="navbar-nav ms-auto">
                        <button 
                            className={`btn ${currentView === 'list' ? 'btn-light' : 'btn-outline-light'} me-2`}
                            onClick={() => setCurrentView('list')}
                            style={{fontSize: '20px'}}
                        >
                            View All Dashboards
                        </button>
                        <button 
                            className={`btn ${currentView === 'create' ? 'btn-light' : 'btn-outline-light'}`}
                            onClick={handleCreateNew}
                            style={{fontSize: '20px'}}
                        >
                            Create New Dashboard
                        </button>
                    </div>
                </div>
            </nav>

            <main className="py-4">
                {currentView === 'list' && (
                    <DashboardList 
                        key={refreshKey}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}
                
                {(currentView === 'create' || currentView === 'edit') && (
                    <DashboardForm 
                        dashboard={selectedDashboard}
                        onSave={handleSave}
                        onCancel={handleCancel}
                    />
                )}
            </main>

        </div>
    );
};

export default DashboardManager;
