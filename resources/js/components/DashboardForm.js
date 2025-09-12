import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DashboardForm = ({ dashboard, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        status: 'active',
        priority: 1,
        data: null
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (dashboard) {
            setFormData({
                title: dashboard.title || '',
                description: dashboard.description || '',
                category: dashboard.category || '',
                status: dashboard.status || 'active',
                priority: dashboard.priority || 1,
                data: dashboard.data || null
            });
        }
    }, [dashboard]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // For priority, ensure it's a number
        if (name === 'priority') {
            const numericValue = parseInt(value) || 1;
            setFormData(prev => ({
                ...prev,
                [name]: numericValue
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.title.trim()) newErrors.title = 'Title is required';
        if (!formData.category.trim()) newErrors.category = 'Category is required';
        if (formData.priority < 1 || formData.priority > 10) newErrors.priority = 'Priority must be between 1 and 10';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;

        setLoading(true);
        try {
            let response;
            if (dashboard) {
                // Update existing dashboard
                response = await axios.put(`/api/dashboards/${dashboard.id}`, formData);
            } else {
                // Create new dashboard
                response = await axios.post('/api/dashboards', formData);
            }
            
            if (onSave) onSave(response.data);
            
            // Reset form if creating new dashboard
            if (!dashboard) {
                setFormData({
                    title: '',
                    description: '',
                    category: '',
                    status: 'active',
                    priority: 1,
                    data: null
                });
            }
        } catch (err) {
            if (err.response && err.response.data && err.response.data.errors) {
                setErrors(err.response.data.errors);
            } else {
                setErrors({ general: 'An error occurred while saving the dashboard' });
            }
            console.error('Error saving dashboard:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card" style={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '15px', boxShadow: '0 4px 6px rgba(65, 105, 225, 0.1)'}}>
                        <div className="card-header" style={{backgroundColor: '#4169E1', color: 'white', borderRadius: '15px 15px 0 0'}}>
                            <h3 style={{fontSize: '20px'}}>{dashboard ? 'Edit Dashboard' : 'Create New Dashboard'}</h3>
                        </div>
                        <div className="card-body">
                            {errors.general && (
                                <div className="alert alert-danger">{errors.general}</div>
                            )}
                            
                            <form onSubmit={handleSubmit} style={{fontSize: '20px'}}>
                                {/* Basic Information Section */}
                                <div className="mb-4">
                                    <h5 className="text-primary border-bottom pb-2 mb-3" style={{fontSize: '20px'}}>Basic Information</h5>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label htmlFor="title" className="form-label fw-semibold">Title *</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                                                id="title"
                                                name="title"
                                                value={formData.title}
                                                onChange={handleChange}
                                                placeholder="Enter dashboard title"
                                                required
                                            />
                                            {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                                        </div>
                                        
                                        <div className="col-md-6">
                                            <label htmlFor="category" className="form-label fw-semibold">Category *</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.category ? 'is-invalid' : ''}`}
                                                id="category"
                                                name="category"
                                                value={formData.category}
                                                onChange={handleChange}
                                                placeholder="Enter category"
                                                required
                                            />
                                            {errors.category && <div className="invalid-feedback">{errors.category}</div>}
                                        </div>
                                    </div>
                                </div>

                                {/* Configuration Section */}
                                <div className="mb-4">
                                    <h5 className="text-primary border-bottom pb-2 mb-3" style={{fontSize: '20px'}}>Configuration</h5>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label htmlFor="status" className="form-label fw-semibold">Status</label>
                                            <select
                                                className={`form-control ${errors.status ? 'is-invalid' : ''}`}
                                                id="status"
                                                name="status"
                                                value={formData.status}
                                                onChange={handleChange}
                                            >
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                                <option value="pending">Pending</option>
                                            </select>
                                            {errors.status && <div className="invalid-feedback">{errors.status}</div>}
                                        </div>
                                        
                                        <div className="col-md-6">
                                            <label htmlFor="priority" className="form-label fw-semibold">Priority (1-10)</label>
                                            <input
                                                type="number"
                                                className={`form-control ${errors.priority ? 'is-invalid' : ''}`}
                                                id="priority"
                                                name="priority"
                                                value={formData.priority}
                                                onChange={handleChange}
                                                min="1"
                                                max="10"
                                                placeholder="Enter priority"
                                            />
                                            {errors.priority && <div className="invalid-feedback">{errors.priority}</div>}
                                        </div>
                                    </div>
                                </div>

                                {/* Description Section */}
                                <div className="mb-4">
                                    <h5 className="text-primary border-bottom pb-2 mb-3" style={{fontSize: '20px'}}>Description</h5>
                                    <div className="row g-3">
                                        <div className="col-12">
                                            <label htmlFor="description" className="form-label fw-semibold">Description</label>
                                            <textarea
                                                className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                                                id="description"
                                                name="description"
                                                value={formData.description}
                                                onChange={handleChange}
                                                placeholder="Enter dashboard description"
                                                rows="4"
                                            />
                                            {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                                        </div>
                                    </div>
                                </div>

                                <div className="d-flex justify-content-end gap-2">
                                    {onCancel && (
                                        <button 
                                            type="button" 
                                            className="btn"
                                            onClick={onCancel}
                                            disabled={loading}
                                            style={{backgroundColor: '#6c757d', color: 'white', border: 'none', fontSize: '20px'}}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                    <button 
                                        type="submit" 
                                        className="btn"
                                        disabled={loading}
                                        style={{backgroundColor: '#4169E1', color: 'white', border: 'none', fontSize: '20px'}}
                                    >
                                        {loading ? 'Saving...' : (dashboard ? 'Update Dashboard' : 'Create Dashboard')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardForm;
