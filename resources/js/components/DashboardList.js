import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DashboardList = ({ onEdit, onDelete, isOnline }) => {
    const [dashboards, setDashboards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadDashboards = async () => {
            try {
                const response = await axios.get('/api/dashboards');
                setDashboards(response.data);
                setError(null);
            } catch (error) {
                setError('Failed to fetch dashboards');
                console.error('Failed to fetch dashboards:', error);
            } finally {
                setLoading(false);
            }
        };

        // Load dashboards if online or if isOnline prop is not provided (default to true)
        if (isOnline !== false) {
            loadDashboards();
        }
    }, [isOnline]);

    const handleDelete = async (dashboardId) => {
        if (window.confirm('Are you sure you want to delete this dashboard?')) {
            try {
                await axios.delete(`/api/dashboards/${dashboardId}`);
                setDashboards(dashboards.filter(dashboard => dashboard.id !== dashboardId));
                if (onDelete) onDelete(dashboardId);
            } catch (err) {
                setError('Failed to delete dashboard');
                console.error('Error deleting dashboard:', err);
            }
        }
    };

    if (loading) return <div className="text-center p-4">Loading dashboards...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;

    return (
        <div className="container-fluid mt-4" style={{backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '10px', padding: '20px', margin: '20px auto'}}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 style={{fontSize: '20px'}}>Dashboard List</h2>
                <button 
                    className="btn"
                    onClick={() => window.location.reload()}
                    style={{fontSize: '20px', backgroundColor: '#4169E1', color: 'white', border: 'none'}}
                >
                    Refresh
                </button>
            </div>
            
            {dashboards.length === 0 ? (
                <div className="alert alert-info">No dashboards found. Create your first dashboard!</div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-striped table-hover" style={{fontSize: '22px'}}>
                        <thead style={{backgroundColor: '#4169E1', color: 'white'}}>
                            <tr>
                                <th scope="col">Title</th>
                                <th scope="col">Department</th>
                                <th scope="col">Grade Level</th>
                                <th scope="col">Subject</th>
                                <th scope="col">School Year</th>
                                <th scope="col">Status</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dashboards.map(dashboard => (
                                <tr key={dashboard.id}>
                                    <td className="fw-medium">{dashboard.title}</td>
                                    <td>
                                        <span className="badge bg-secondary">{dashboard.category}</span>
                                    </td>
                                    <td>{dashboard.grade_level || 'Not specified'}</td>
                                    <td>{dashboard.subject || 'Not specified'}</td>
                                    <td>{dashboard.school_year || 'Not specified'}</td>
                                    <td>
                                        <span className={`badge ${
                                            dashboard.status === 'active' ? 'bg-success' : 
                                            dashboard.status === 'inactive' ? 'bg-danger' : 'bg-warning'
                                        }`}>
                                            {dashboard.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="btn-group" role="group">
                                            <button 
                                                className="btn btn-sm"
                                                onClick={() => onEdit && onEdit(dashboard)}
                                                title="Edit Dashboard"
                                                style={{backgroundColor: '#4169E1', color: 'white', border: 'none', marginRight: '5px', fontSize: '20px'}}
                                            >
                                                <i className="fas fa-edit"></i> Edit
                                            </button>
                                            <button 
                                                className="btn btn-sm"
                                                onClick={() => handleDelete(dashboard.id)}
                                                title="Delete Dashboard"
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

export default DashboardList;
