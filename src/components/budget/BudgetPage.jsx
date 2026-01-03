import React, { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, PieChart as PieChartIcon, Calendar, Plus } from 'lucide-react';
import { mockTrips } from '../../data/mockData';
import Card from '../shared/Card';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import './BudgetPage.css';

const BudgetPage = () => {
    const [selectedTrip, setSelectedTrip] = useState(mockTrips[0]?.id || null);
    const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
    const [expenses, setExpenses] = useState([]);

    // Calculate budget statistics
    const totalBudget = mockTrips.reduce((sum, trip) => sum + (trip.totalBudget || 0), 0);
    const upcomingBudget = mockTrips
        .filter(trip => new Date(trip.startDate) >= new Date())
        .reduce((sum, trip) => sum + (trip.totalBudget || 0), 0);

    // Mock budget breakdown by category
    const budgetCategories = [
        { name: 'Accommodation', amount: 2500, percentage: 35, color: '#1E3A8A' },
        { name: 'Transportation', amount: 1800, percentage: 25, color: '#3B82F6' },
        { name: 'Food & Dining', amount: 1200, percentage: 17, color: '#F5C77A' },
        { name: 'Activities', amount: 1000, percentage: 14, color: '#10B981' },
        { name: 'Shopping', amount: 400, percentage: 6, color: '#F59E0B' },
        { name: 'Miscellaneous', amount: 200, percentage: 3, color: '#9CA3AF' },
    ];

    // Mock daily expenses
    const dailyExpenses = [
        { day: 'Mon', amount: 150 },
        { day: 'Tue', amount: 280 },
        { day: 'Wed', amount: 320 },
        { day: 'Thu', amount: 190 },
        { day: 'Fri', amount: 410 },
        { day: 'Sat', amount: 380 },
        { day: 'Sun', amount: 220 },
    ];

    const maxExpense = Math.max(...dailyExpenses.map(d => d.amount));

    const handleAddExpense = (expenseData) => {
        const newExpense = {
            ...expenseData,
            id: Date.now().toString(),
            tripId: selectedTrip,
            createdAt: new Date(),
        };
        setExpenses([newExpense, ...expenses]);
        setIsAddExpenseOpen(false);
        alert(`Expense added: ₹${expenseData.amount} for ${expenseData.category}`);
    };

    return (
        <div className="budget-page">
            <div className="budget-container">
                {/* Header */}
                <div className="page-header">
                    <div>
                        <h1>Budget Dashboard</h1>
                        <p className="page-subtitle">Track and manage your travel expenses</p>
                    </div>
                    <Button
                        variant="primary"
                        icon={<Plus size={20} />}
                        onClick={() => setIsAddExpenseOpen(true)}
                    >
                        Add Expense
                    </Button>
                </div>

                {/* Overview Stats */}
                <div className="budget-overview">
                    <Card variant="elevated" className="budget-stat-card total">
                        <div className="stat-icon">
                            <DollarSign size={28} />
                        </div>
                        <div className="stat-details">
                            <div className="stat-label">Total Budget</div>
                            <div className="stat-amount">₹{totalBudget.toLocaleString()}</div>
                            <div className="stat-change positive">
                                <TrendingUp size={16} />
                                <span>All trips</span>
                            </div>
                        </div>
                    </Card>

                    <Card variant="elevated" className="budget-stat-card upcoming">
                        <div className="stat-icon">
                            <Calendar size={28} />
                        </div>
                        <div className="stat-details">
                            <div className="stat-label">Upcoming Trips</div>
                            <div className="stat-amount">₹{upcomingBudget.toLocaleString()}</div>
                            <div className="stat-change">
                                <span>{mockTrips.filter(t => new Date(t.startDate) >= new Date()).length} trips</span>
                            </div>
                        </div>
                    </Card>

                    <Card variant="elevated" className="budget-stat-card average">
                        <div className="stat-icon">
                            <PieChartIcon size={28} />
                        </div>
                        <div className="stat-details">
                            <div className="stat-label">Avg per Trip</div>
                            <div className="stat-amount">
                                ₹{mockTrips.length > 0 ? Math.round(totalBudget / mockTrips.length).toLocaleString() : 0}
                            </div>
                            <div className="stat-change">
                                <span>Estimated</span>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Budget Breakdown */}
                <div className="budget-content">
                    <div className="budget-left">
                        <Card variant="elevated" className="budget-chart-card">
                            <h3 className="card-title">Budget Breakdown by Category</h3>
                            <div className="category-list">
                                {budgetCategories.map((category) => (
                                    <div key={category.name} className="category-item">
                                        <div className="category-header">
                                            <div className="category-info">
                                                <div
                                                    className="category-color"
                                                    style={{ background: category.color }}
                                                />
                                                <span className="category-name">{category.name}</span>
                                            </div>
                                            <div className="category-amounts">
                                                <span className="category-percentage">{category.percentage}%</span>
                                                <span className="category-amount">₹{category.amount}</span>
                                            </div>
                                        </div>
                                        <div className="category-bar">
                                            <div
                                                className="category-fill"
                                                style={{
                                                    width: `${category.percentage}%`,
                                                    background: category.color
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card variant="elevated" className="budget-chart-card">
                            <h3 className="card-title">Daily Expenses (This Week)</h3>
                            <div className="bar-chart">
                                {dailyExpenses.map((day) => (
                                    <div key={day.day} className="bar-item">
                                        <div className="bar-container">
                                            <div
                                                className="bar-fill"
                                                style={{ height: `${(day.amount / maxExpense) * 100}%` }}
                                            >
                                                <span className="bar-amount">₹{day.amount}</span>
                                            </div>
                                        </div>
                                        <span className="bar-label">{day.day}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    <div className="budget-right">
                        <Card variant="elevated" className="trip-selector-card">
                            <h3 className="card-title">Select Trip</h3>
                            <div className="trip-list">
                                {mockTrips.map((trip) => (
                                    <div
                                        key={trip.id}
                                        className={`trip-item ${selectedTrip === trip.id ? 'selected' : ''}`}
                                        onClick={() => setSelectedTrip(trip.id)}
                                    >
                                        <div className="trip-item-info">
                                            <div className="trip-item-name">{trip.tripName}</div>
                                            <div className="trip-item-budget">₹{trip.totalBudget?.toLocaleString()}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card variant="elevated" className="tips-card">
                            <h3 className="card-title">💡 Budget Tips</h3>
                            <ul className="tips-list">
                                <li>Book accommodations early to save up to 30%</li>
                                <li>Use public transport instead of taxis</li>
                                <li>Eat at local restaurants for authentic experiences</li>
                                <li>Look for free walking tours in major cities</li>
                                <li>Travel during shoulder season for better deals</li>
                            </ul>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Add Expense Modal */}
            <Modal
                isOpen={isAddExpenseOpen}
                onClose={() => setIsAddExpenseOpen(false)}
                title="Add New Expense"
                size="md"
            >
                <AddExpenseForm
                    onSubmit={handleAddExpense}
                    onCancel={() => setIsAddExpenseOpen(false)}
                />
            </Modal>
        </div>
    );
};

// Add Expense Form Component
const AddExpenseForm = ({ onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        category: 'Accommodation',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        description: '',
    });

    const categories = [
        'Accommodation',
        'Transportation',
        'Food & Dining',
        'Activities',
        'Shopping',
        'Miscellaneous'
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.amount || parseFloat(formData.amount) <= 0) {
            alert('Please enter a valid amount');
            return;
        }

        onSubmit({
            ...formData,
            amount: parseFloat(formData.amount)
        });
    };

    return (
        <form onSubmit={handleSubmit} className="expense-form">
            <div className="form-group">
                <label className="form-label">Category</label>
                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="form-input"
                    required
                >
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label className="form-label">Amount (₹)</label>
                <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter amount"
                    min="0"
                    step="0.01"
                    required
                />
            </div>

            <div className="form-group">
                <label className="form-label">Date</label>
                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="form-input"
                    required
                />
            </div>

            <div className="form-group">
                <label className="form-label">Description (Optional)</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter expense details..."
                    rows="3"
                />
            </div>

            <div className="form-actions">
                <Button type="button" variant="outline" onClick={onCancel} fullWidth>
                    Cancel
                </Button>
                <Button type="submit" variant="primary" fullWidth>
                    Add Expense
                </Button>
            </div>
        </form>
    );
};

export default BudgetPage;
