import React, { useState } from 'react';
import { Calendar, FileText, Image, DollarSign } from 'lucide-react';
import Button from '../shared/Button';
import './CreateTripForm.css';

const CreateTripForm = ({ onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        tripName: '',
        description: '',
        startDate: '',
        endDate: '',
        totalBudget: '',
        coverImageUrl: '',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.tripName.trim()) {
            newErrors.tripName = 'Trip name is required';
        }

        if (!formData.startDate) {
            newErrors.startDate = 'Start date is required';
        }

        if (!formData.endDate) {
            newErrors.endDate = 'End date is required';
        }

        if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
            newErrors.endDate = 'End date must be after start date';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validate()) {
            const tripData = {
                ...formData,
                totalBudget: formData.totalBudget ? parseFloat(formData.totalBudget) : 0,
                coverImageUrl: formData.coverImageUrl || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
                isPublic: false,
            };

            onSubmit(tripData);
        }
    };

    return (
        <form className="create-trip-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="tripName" className="form-label">
                    <FileText size={18} />
                    <span>Trip Name *</span>
                </label>
                <input
                    type="text"
                    id="tripName"
                    name="tripName"
                    value={formData.tripName}
                    onChange={handleChange}
                    className={`form-input ${errors.tripName ? 'input-error' : ''}`}
                    placeholder="e.g., European Summer Adventure"
                />
                {errors.tripName && <span className="error-message">{errors.tripName}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="description" className="form-label">
                    <FileText size={18} />
                    <span>Description</span>
                </label>
                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="Tell us about your trip..."
                    rows="3"
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="startDate" className="form-label">
                        <Calendar size={18} />
                        <span>Start Date *</span>
                    </label>
                    <input
                        type="date"
                        id="startDate"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        className={`form-input ${errors.startDate ? 'input-error' : ''}`}
                        min={new Date().toISOString().split('T')[0]}
                    />
                    {errors.startDate && <span className="error-message">{errors.startDate}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="endDate" className="form-label">
                        <Calendar size={18} />
                        <span>End Date *</span>
                    </label>
                    <input
                        type="date"
                        id="endDate"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        className={`form-input ${errors.endDate ? 'input-error' : ''}`}
                        min={formData.startDate || new Date().toISOString().split('T')[0]}
                    />
                    {errors.endDate && <span className="error-message">{errors.endDate}</span>}
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="totalBudget" className="form-label">
                    <DollarSign size={18} />
                    <span>Budget (Optional)</span>
                </label>
                <input
                    type="number"
                    id="totalBudget"
                    name="totalBudget"
                    value={formData.totalBudget}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                />
            </div>

            <div className="form-group">
                <label htmlFor="coverImageUrl" className="form-label">
                    <Image size={18} />
                    <span>Cover Image URL (Optional)</span>
                </label>
                <input
                    type="url"
                    id="coverImageUrl"
                    name="coverImageUrl"
                    value={formData.coverImageUrl}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="https://example.com/image.jpg"
                />
                <span className="input-hint">Or leave blank for a default image</span>
            </div>

            <div className="form-actions">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={onCancel}
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    variant="primary"
                >
                    Create Trip
                </Button>
            </div>
        </form>
    );
};

export default CreateTripForm;
