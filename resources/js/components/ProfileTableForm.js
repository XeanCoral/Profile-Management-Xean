import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfileTableForm = ({ profileTable, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        table_type: 'general',
        status: 'active',
        capacity: 1,
        location: '',
        metadata: null
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (profileTable) {
            setFormData({
                name: profileTable.name || '',
                description: profileTable.description || '',
                table_type: profileTable.table_type || 'general',
                status: profileTable.status || 'active',
                capacity: profileTable.capacity || 1,
                location: profileTable.location || '',
                metadata: profileTable.metadata || null
            });
        }
    }, [profileTable]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // For capacity, ensure it's a number
        if (name === 'capacity') {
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
        
        // Clear messages when user starts typing
        if (successMessage) setSuccessMessage('');
        if (errorMessage) setErrorMessage('');
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.name.trim()) newErrors.name = 'Table name is required';
        if (!formData.table_type.trim()) newErrors.table_type = 'Table type is required';
        if (formData.capacity < 1 || formData.capacity > 50) newErrors.capacity = 'Capacity must be between 1 and 50';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        // Stronger duplicate prevention
        if (loading || isSubmitting) return;

        setLoading(true);
        setIsSubmitting(true);
        setSuccessMessage('');
        setErrorMessage('');
        setErrors({});
        
        try {
            let response;
            if (profileTable) {
                // Update existing profile table
                response = await axios.put(`/api/profile-tables/${profileTable.id}`, formData);
                setSuccessMessage('Profile table updated successfully!');
            } else {
                // Create new profile table
                response = await axios.post('/api/profile-tables', formData);
                setSuccessMessage('Profile table created successfully!');
            }
            
            if (onSave) onSave(response.data);
            
            // Reset form if creating new profile table
            if (!profileTable) {
                setFormData({
                    name: '',
                    description: '',
                    table_type: 'general',
                    status: 'active',
                    capacity: 1,
                    location: '',
                    metadata: null
                });
            }
            
            // Small delay to prevent rapid resubmission
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (err) {
            if (err.response && err.response.status === 409) {
                setErrorMessage('Table with this name and location already exists!');
            } else if (err.response && err.response.data && err.response.data.errors) {
                setErrors(err.response.data.errors);
                setErrorMessage('Please check the form for validation errors.');
            } else if (err.response && err.response.data && err.response.data.error) {
                setErrorMessage(err.response.data.error);
            } else {
                setErrorMessage('Failed to save profile table. Please try again.');
            }
            console.error('Error saving profile table:', err);
        } finally {
            setLoading(false);
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card" style={{backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '15px', boxShadow: '0 4px 6px rgba(65, 105, 225, 0.1)'}}>
                        <div className="card-header" style={{backgroundColor: '#4169E1', color: 'white', borderRadius: '15px 15px 0 0'}}>
                            <h3 style={{fontSize: '20px'}}>{profileTable ? 'Edit Profile Table' : 'Create New Profile Table'}</h3>
                        </div>
                        <div className="card-body">
                            {/* Success Message */}
                            {successMessage && (
                                <div className="alert alert-success alert-dismissible fade show" role="alert">
                                    <i className="fas fa-check-circle me-2"></i>
                                    {successMessage}
                                    <button type="button" className="btn-close" onClick={() => setSuccessMessage('')}></button>
                                </div>
                            )}
                            
                            {/* Error Message */}
                            {errorMessage && (
                                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                    <i className="fas fa-exclamation-triangle me-2"></i>
                                    {errorMessage}
                                    <button type="button" className="btn-close" onClick={() => setErrorMessage('')}></button>
                                </div>
                            )}
                            
                            {errors.general && (
                                <div className="alert alert-danger">{errors.general}</div>
                            )}
                            
                            <form onSubmit={handleSubmit} style={{fontSize: '20px'}}>
                                {/* Basic Information Section */}
                                <div className="mb-4">
                                    <h5 className="text-primary border-bottom pb-2 mb-3" style={{fontSize: '20px'}}>Basic Information</h5>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label htmlFor="name" className="form-label fw-semibold">Table Name *</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Enter table name"
                                                required
                                            />
                                            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                                        </div>
                                        
                                        <div className="col-md-6">
                                            <label htmlFor="table_type" className="form-label fw-semibold">Table Type *</label>
                                            <select
                                                className={`form-control ${errors.table_type ? 'is-invalid' : ''}`}
                                                id="table_type"
                                                name="table_type"
                                                value={formData.table_type}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="general">General</option>
                                                <option value="conference">Conference</option>
                                                <option value="dining">Dining</option>
                                                <option value="meeting">Meeting</option>
                                                <option value="study">Study</option>
                                                <option value="work">Work</option>
                                            </select>
                                            {errors.table_type && <div className="invalid-feedback">{errors.table_type}</div>}
                                        </div>
                                    </div>
                                </div>

                                {/* Configuration Section */}
                                <div className="mb-4">
                                    <h5 className="text-primary border-bottom pb-2 mb-3" style={{fontSize: '20px'}}>Configuration</h5>
                                    <div className="row g-3">
                                        <div className="col-md-4">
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
                                                <option value="maintenance">Maintenance</option>
                                            </select>
                                            {errors.status && <div className="invalid-feedback">{errors.status}</div>}
                                        </div>
                                        
                                        <div className="col-md-4">
                                            <label htmlFor="capacity" className="form-label fw-semibold">Capacity (1-50) *</label>
                                            <input
                                                type="number"
                                                className={`form-control ${errors.capacity ? 'is-invalid' : ''}`}
                                                id="capacity"
                                                name="capacity"
                                                value={formData.capacity}
                                                onChange={handleChange}
                                                min="1"
                                                max="50"
                                                placeholder="Enter capacity"
                                                required
                                            />
                                            {errors.capacity && <div className="invalid-feedback">{errors.capacity}</div>}
                                        </div>
                                        
                                        <div className="col-md-4">
                                            <label htmlFor="location" className="form-label fw-semibold">Location</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.location ? 'is-invalid' : ''}`}
                                                id="location"
                                                name="location"
                                                value={formData.location}
                                                onChange={handleChange}
                                                placeholder="Enter location"
                                            />
                                            {errors.location && <div className="invalid-feedback">{errors.location}</div>}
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
                                                placeholder="Enter table description"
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
                                        disabled={loading || isSubmitting}
                                        style={{backgroundColor: '#4169E1', color: 'white', border: 'none', fontSize: '20px'}}
                                    >
                                        {(loading || isSubmitting) ? 'Saving...' : (profileTable ? 'Update Table' : 'Create Table')}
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

export default ProfileTableForm;
