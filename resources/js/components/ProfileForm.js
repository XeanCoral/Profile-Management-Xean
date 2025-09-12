import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfileForm = ({ profile, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        fname: '',
        lname: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: ''
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (profile) {
            setFormData({
                fname: profile.fname || '',
                lname: profile.lname || '',
                email: profile.email || '',
                phone: profile.phone || '',
                address: profile.address || '',
                city: profile.city || '',
                state: profile.state || '',
                zipCode: profile.zip_code || '',
                country: profile.country || ''
            });
        }
    }, [profile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // For phone number, only allow numeric characters
        if (name === 'phone') {
            const numericValue = value.replace(/[^0-9]/g, '');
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
        
        if (!formData.fname.trim()) newErrors.fname = 'First name is required';
        if (!formData.lname.trim()) newErrors.lname = 'Last name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.state.trim()) newErrors.state = 'State is required';
        if (!formData.zipCode.trim()) newErrors.zipCode = 'Zip code is required';
        if (!formData.country.trim()) newErrors.country = 'Country is required';

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (formData.email && !emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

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
            if (profile) {
                // Update existing profile
                response = await axios.put(`/api/profiles/${profile.id}`, formData);
                setSuccessMessage('Profile updated successfully!');
            } else {
                // Create new profile
                response = await axios.post('/api/register', formData);
                setSuccessMessage('Profile created successfully!');
            }
            
            if (onSave) onSave(response.data);
            
            // Reset form if creating new profile
            if (!profile) {
                setFormData({
                    fname: '',
                    lname: '',
                    email: '',
                    phone: '',
                    address: '',
                    city: '',
                    state: '',
                    zipCode: '',
                    country: ''
                });
            }
            
            // Small delay to prevent rapid resubmission
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (err) {
            if (err.response && err.response.status === 409) {
                setErrorMessage('Profile with this email or name/phone combination already exists!');
            } else if (err.response && err.response.data && err.response.data.errors) {
                setErrors(err.response.data.errors);
                setErrorMessage('Please check the form for validation errors.');
            } else if (err.response && err.response.data && err.response.data.error) {
                setErrorMessage(err.response.data.error);
            } else {
                setErrorMessage('Failed to save profile. Please try again.');
            }
            console.error('Error saving profile:', err);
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
                            <h3 style={{fontSize: '20px'}}>{profile ? 'Edit Profile' : 'Create New Profile'}</h3>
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
                                {/* Personal Information Section */}
                                <div className="mb-4">
                                    <h5 className="text-primary border-bottom pb-2 mb-3" style={{fontSize: '20px'}}>Personal Information</h5>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label htmlFor="fname" className="form-label fw-semibold">First Name *</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.fname ? 'is-invalid' : ''}`}
                                                id="fname"
                                                name="fname"
                                                value={formData.fname}
                                                onChange={handleChange}
                                                placeholder="Enter first name"
                                                required
                                            />
                                            {errors.fname && <div className="invalid-feedback">{errors.fname}</div>}
                                        </div>
                                        
                                        <div className="col-md-6">
                                            <label htmlFor="lname" className="form-label fw-semibold">Last Name *</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.lname ? 'is-invalid' : ''}`}
                                                id="lname"
                                                name="lname"
                                                value={formData.lname}
                                                onChange={handleChange}
                                                placeholder="Enter last name"
                                                required
                                            />
                                            {errors.lname && <div className="invalid-feedback">{errors.lname}</div>}
                                        </div>
                                    </div>
                                </div>

                                {/* Contact Information Section */}
                                <div className="mb-4">
                                    <h5 className="text-primary border-bottom pb-2 mb-3" style={{fontSize: '20px'}}>Contact Information</h5>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label htmlFor="email" className="form-label fw-semibold">Email Address *</label>
                                            <input
                                                type="email"
                                                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="Enter email address"
                                                required
                                            />
                                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                        </div>
                                        
                                        <div className="col-md-6">
                                            <label htmlFor="phone" className="form-label fw-semibold">Phone Number *</label>
                                            <input
                                                type="tel"
                                                className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="Enter phone number (numbers only)"
                                                pattern="[0-9]*"
                                                inputMode="numeric"
                                                required
                                            />
                                            {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                                        </div>
                                    </div>
                                </div>

                                {/* Address Information Section */}
                                <div className="mb-4">
                                    <h5 className="text-primary border-bottom pb-2 mb-3" style={{fontSize: '20px'}}>Address Information</h5>
                                    <div className="row g-3">
                                        <div className="col-12">
                                            <label htmlFor="address" className="form-label fw-semibold">Street Address *</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                                                id="address"
                                                name="address"
                                                value={formData.address}
                                                onChange={handleChange}
                                                placeholder="Enter street address"
                                                required
                                            />
                                            {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                                        </div>
                                        
                                        <div className="col-md-4">
                                            <label htmlFor="city" className="form-label fw-semibold">City *</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                                                id="city"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleChange}
                                                placeholder="Enter city"
                                                required
                                            />
                                            {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                                        </div>
                                        
                                        <div className="col-md-4">
                                            <label htmlFor="state" className="form-label fw-semibold">State/Province *</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.state ? 'is-invalid' : ''}`}
                                                id="state"
                                                name="state"
                                                value={formData.state}
                                                onChange={handleChange}
                                                placeholder="Enter state/province"
                                                required
                                            />
                                            {errors.state && <div className="invalid-feedback">{errors.state}</div>}
                                        </div>
                                        
                                        <div className="col-md-4">
                                            <label htmlFor="zipCode" className="form-label fw-semibold">Zip/Postal Code *</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.zipCode ? 'is-invalid' : ''}`}
                                                id="zipCode"
                                                name="zipCode"
                                                value={formData.zipCode}
                                                onChange={handleChange}
                                                placeholder="Enter zip/postal code"
                                                required
                                            />
                                            {errors.zipCode && <div className="invalid-feedback">{errors.zipCode}</div>}
                                        </div>
                                        
                                        <div className="col-12">
                                            <label htmlFor="country" className="form-label fw-semibold">Country *</label>
                                            <input
                                                type="text"
                                                className={`form-control ${errors.country ? 'is-invalid' : ''}`}
                                                id="country"
                                                name="country"
                                                value={formData.country}
                                                onChange={handleChange}
                                                placeholder="Enter country"
                                                required
                                            />
                                            {errors.country && <div className="invalid-feedback">{errors.country}</div>}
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
                                        {(loading || isSubmitting) ? 'Saving...' : (profile ? 'Update Profile' : 'Create Profile')}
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

export default ProfileForm;
