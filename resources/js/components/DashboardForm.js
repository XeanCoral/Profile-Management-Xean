import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DashboardForm = ({ dashboard, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        status: 'active',
        priority: 1,
        grade_level: '',
        subject: '',
        school_year: '',
        data: null
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (dashboard) {
            setFormData({
                title: dashboard.title || '',
                description: dashboard.description || '',
                category: dashboard.category || '',
                status: dashboard.status || 'active',
                priority: dashboard.priority || 1,
                grade_level: dashboard.grade_level || '',
                subject: dashboard.subject || '',
                school_year: dashboard.school_year || '',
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
        
        // Clear messages when user starts typing
        if (successMessage) setSuccessMessage('');
        if (errorMessage) setErrorMessage('');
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
        
        // Stronger duplicate prevention
        if (loading || isSubmitting) return;

        setLoading(true);
        setIsSubmitting(true);
        setSuccessMessage('');
        setErrorMessage('');
        setErrors({});
        
        try {
            let response;
            if (dashboard) {
                // Update existing dashboard
                response = await axios.put(`/api/dashboards/${dashboard.id}`, formData);
                setSuccessMessage('Dashboard updated successfully!');
            } else {
                // Create new dashboard
                response = await axios.post('/api/dashboards', formData);
                setSuccessMessage('Dashboard created successfully!');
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
                    grade_level: '',
                    subject: '',
                    school_year: '',
                    data: null
                });
            }
            
            // Small delay to prevent rapid resubmission
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (err) {
            if (err.response && err.response.status === 409) {
                setErrorMessage('Dashboard with this title and department already exists!');
            } else if (err.response && err.response.data && err.response.data.errors) {
                setErrors(err.response.data.errors);
                setErrorMessage('Please check the form for validation errors.');
            } else if (err.response && err.response.data && err.response.data.error) {
                setErrorMessage(err.response.data.error);
            } else {
                setErrorMessage('Failed to save dashboard. Please try again.');
            }
            console.error('Error saving dashboard:', err);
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
                            <h3 style={{fontSize: '20px'}}>{dashboard ? 'Edit Dashboard' : 'Create New Dashboard'}</h3>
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
                                            <label htmlFor="category" className="form-label fw-semibold">Department *</label>
                                            <select
                                                className={`form-control ${errors.category ? 'is-invalid' : ''}`}
                                                id="category"
                                                name="category"
                                                value={formData.category}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select Department</option>
                                                <option value="Mathematics">Mathematics</option>
                                                <option value="Science">Science</option>
                                                <option value="English">English</option>
                                                <option value="History">History</option>
                                                <option value="Physical Education">Physical Education</option>
                                                <option value="Arts">Arts</option>
                                                <option value="Music">Music</option>
                                                <option value="Computer Science">Computer Science</option>
                                                <option value="Administration">Administration</option>
                                                <option value="Library">Library</option>
                                            </select>
                                            {errors.category && <div className="invalid-feedback">{errors.category}</div>}
                                        </div>
                                    </div>
                                </div>

                                {/* School Information Section */}
                                <div className="mb-4">
                                    <h5 className="text-primary border-bottom pb-2 mb-3" style={{fontSize: '20px'}}>School Information</h5>
                                    <div className="row g-3">
                                        <div className="col-md-4">
                                            <label htmlFor="grade_level" className="form-label fw-semibold">Grade Level</label>
                                            <select
                                                className={`form-control ${errors.grade_level ? 'is-invalid' : ''}`}
                                                id="grade_level"
                                                name="grade_level"
                                                value={formData.grade_level}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Grade Level</option>
                                                <option value="Kindergarten">Kindergarten</option>
                                                <option value="Grade 1">Grade 1</option>
                                                <option value="Grade 2">Grade 2</option>
                                                <option value="Grade 3">Grade 3</option>
                                                <option value="Grade 4">Grade 4</option>
                                                <option value="Grade 5">Grade 5</option>
                                                <option value="Grade 6">Grade 6</option>
                                                <option value="Grade 7">Grade 7</option>
                                                <option value="Grade 8">Grade 8</option>
                                                <option value="Grade 9">Grade 9</option>
                                                <option value="Grade 10">Grade 10</option>
                                                <option value="Grade 11">Grade 11</option>
                                                <option value="Grade 12">Grade 12</option>
                                                <option value="All Grades">All Grades</option>
                                            </select>
                                            {errors.grade_level && <div className="invalid-feedback">{errors.grade_level}</div>}
                                        </div>
                                        
                                        <div className="col-md-4">
                                            <label htmlFor="subject" className="form-label fw-semibold">Subject</label>
                                            <select
                                                className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                                                id="subject"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Subject</option>
                                                <option value="Mathematics">Mathematics</option>
                                                <option value="Algebra">Algebra</option>
                                                <option value="Geometry">Geometry</option>
                                                <option value="Biology">Biology</option>
                                                <option value="Chemistry">Chemistry</option>
                                                <option value="Physics">Physics</option>
                                                <option value="English Literature">English Literature</option>
                                                <option value="English Grammar">English Grammar</option>
                                                <option value="World History">World History</option>
                                                <option value="Geography">Geography</option>
                                                <option value="Physical Education">Physical Education</option>
                                                <option value="Art">Art</option>
                                                <option value="Music">Music</option>
                                                <option value="Computer Science">Computer Science</option>
                                                <option value="General">General</option>
                                            </select>
                                            {errors.subject && <div className="invalid-feedback">{errors.subject}</div>}
                                        </div>
                                        
                                        <div className="col-md-4">
                                            <label htmlFor="school_year" className="form-label fw-semibold">School Year</label>
                                            <select
                                                className={`form-control ${errors.school_year ? 'is-invalid' : ''}`}
                                                id="school_year"
                                                name="school_year"
                                                value={formData.school_year}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select School Year</option>
                                                <option value="2023-2024">2023-2024</option>
                                                <option value="2024-2025">2024-2025</option>
                                                <option value="2025-2026">2025-2026</option>
                                                <option value="2026-2027">2026-2027</option>
                                            </select>
                                            {errors.school_year && <div className="invalid-feedback">{errors.school_year}</div>}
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
                                        disabled={loading || isSubmitting}
                                        style={{backgroundColor: '#4169E1', color: 'white', border: 'none', fontSize: '20px'}}
                                    >
                                        {(loading || isSubmitting) ? 'Saving...' : (dashboard ? 'Update Dashboard' : 'Create Dashboard')}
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
