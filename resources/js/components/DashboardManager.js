import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardList from './DashboardList';
import DashboardForm from './DashboardForm';

const DashboardManager = () => {
    const [currentView, setCurrentView] = useState('list'); // 'list', 'create', 'edit'
    const [selectedDashboard, setSelectedDashboard] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);
    const [error, setError] = useState(null);
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    const handleCreateNew = () => {
        setSelectedDashboard(null);
        setCurrentView('create');
    };

    const handleEdit = (dashboard) => {
        setSelectedDashboard(dashboard);
        setCurrentView('edit');
    };

    // Fetch all dashboards
    const fetchDashboards = async () => {
        try {
            const response = await axios.get('/api/dashboards');
            return response.data;
        } catch (error) {
            setError('Failed to fetch dashboards: ' + error.message);
            return [];
        }
    };

    // Create new dashboard
    const createDashboard = async (dashboardData) => {
        try {
            const response = await axios.post('/api/dashboards', dashboardData);
            setRefreshKey(prev => prev + 1);
            return response.data;
        } catch (error) {
            setError('Failed to create dashboard: ' + error.message);
            throw error;
        }
    };

    // Update existing dashboard
    const updateDashboard = async (id, dashboardData) => {
        try {
            const response = await axios.put(`/api/dashboards/${id}`, dashboardData);
            setRefreshKey(prev => prev + 1);
            return response.data;
        } catch (error) {
            setError('Failed to update dashboard: ' + error.message);
            throw error;
        }
    };

    // Delete dashboard
    const handleDelete = async (dashboardId) => {
        try {
            if (!isOnline) {
                throw new Error('Cannot delete dashboard while offline');
            }
            await axios.delete(`/api/dashboards/${dashboardId}`);
            setRefreshKey(prev => prev + 1);
            setError(null);
        } catch (error) {
            setError('Failed to delete dashboard: ' + error.message);
        }
    };

    // Modified handleSave to use create/update operations
    const handleSave = async (savedDashboard) => {
        try {
            if (!isOnline) {
                throw new Error('Cannot save changes while offline');
            }

            if (selectedDashboard) {
                await updateDashboard(selectedDashboard.id, savedDashboard);
            } else {
                await createDashboard(savedDashboard);
            }

            setCurrentView('list');
            setSelectedDashboard(null);
            setError(null);
        } catch (error) {
            setError(error.message);
        }
    };

    // Add useEffect to fetch dashboards when component mounts
    useEffect(() => {
        if (isOnline && currentView === 'list') {
            fetchDashboards();
        }
    }, [currentView, isOnline, refreshKey]);

    return (
        <div className="min-vh-100" style={{background: 'linear-gradient(135deg, #4169E1 0%, #ffffff 100%)'}}>
            <nav className="navbar navbar-expand-lg navbar-dark" style={{backgroundColor: '#4169E1'}}>
                <div className="container">
                    <span className="navbar-brand" style={{fontSize: '20px'}}>School Dashboard Management</span>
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
                        isOnline={isOnline}
                    />
                )}
                
                {(currentView === 'create' || currentView === 'edit') && (
                    <DashboardForm 
                        dashboard={selectedDashboard}
                        onSave={handleSave}
                        onCancel={() => setCurrentView('list')}
                    />
                )}
            </main>

        </div>
    );
};

export default DashboardManager;
