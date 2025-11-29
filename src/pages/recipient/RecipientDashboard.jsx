import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function RecipientDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0 });
    const [availableItems, setAvailableItems] = useState([]);
    const [myRequests, setMyRequests] = useState([]);
    const [recommendedItems, setRecommendedItems] = useState([]);

    useEffect(() => {
        if (user) {
            fetchStats();
            fetchAvailableItems();
            fetchMyRequests();
        }
    }, [user]);

    const fetchStats = async () => {
        try {
            const response = await axios.get(`http://localhost:3001/requests?recipientId=${user.id}`);
            const requests = response.data;
            setStats({
                total: requests.length,
                pending: requests.filter(r => r.status === 'pending').length,
                approved: requests.filter(r => r.status === 'approved').length,
            });
        } catch (error) {
            console.error("Error fetching stats:", error);
        }
    };

    const fetchAvailableItems = async () => {
        try {
            const response = await axios.get('http://localhost:3001/items?status=approved');
            const items = response.data;
            setAvailableItems(items.slice(0, 6)); // Show top 6

            // Simple recommendation: items in categories the user has requested before
            const myReqs = await axios.get(`http://localhost:3001/requests?recipientId=${user.id}`);
            const requestedCategories = [...new Set(myReqs.data.map(r => {
                // Try to get category from item
                return 'food'; // Default for now
            }))];

            const recommended = items.filter(item =>
                requestedCategories.includes(item.category)
            ).slice(0, 3);

            setRecommendedItems(recommended.length > 0 ? recommended : items.slice(0, 3));
        } catch (error) {
            console.error("Error fetching available items:", error);
        }
    };

    const fetchMyRequests = async () => {
        try {
            const response = await axios.get(`http://localhost:3001/requests?recipientId=${user.id}`);
            setMyRequests(response.data.slice(0, 5));
        } catch (error) {
            console.error("Error fetching requests:", error);
        }
    };

    const getCategoryIcon = (category) => {
        const icons = {
            food: '🍲',
            clothes: '👕',
            education: '📚',
            medical: '🏥',
            default: '📦'
        };
        return icons[category] || icons.default;
    };

    const getStatusSteps = (status) => {
        const steps = [
            { label: 'Submitted', active: true },
            { label: 'Under Review', active: status !== 'pending' },
            { label: 'Approved', active: status === 'approved' }
        ];
        return steps;
    };

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            {/* Welcome Header */}
            <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white p-8 rounded-lg shadow-lg">
                <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}! 🌟</h1>
                <p className="text-green-100">Find the help you need from our generous donors</p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-t-4 border-blue-500 hover:shadow-xl transition-shadow">
                    <CardContent className="p-6 text-center">
                        <div className="text-5xl font-bold text-blue-600 mb-2">{stats.total}</div>
                        <div className="text-gray-600 font-medium">Total Requests</div>
                        <div className="text-xs text-gray-500 mt-1">All time</div>
                    </CardContent>
                </Card>
                <Card className="border-t-4 border-yellow-500 hover:shadow-xl transition-shadow">
                    <CardContent className="p-6 text-center">
                        <div className="text-5xl font-bold text-yellow-600 mb-2">{stats.pending}</div>
                        <div className="text-gray-600 font-medium">Pending Requests</div>
                        <div className="text-xs text-gray-500 mt-1">Awaiting approval</div>
                    </CardContent>
                </Card>
                <Card className="border-t-4 border-green-500 hover:shadow-xl transition-shadow">
                    <CardContent className="p-6 text-center">
                        <div className="text-5xl font-bold text-green-600 mb-2">{stats.approved}</div>
                        <div className="text-gray-600 font-medium">Approved Requests</div>
                        <div className="text-xs text-gray-500 mt-1">Ready for collection</div>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-green-50 to-teal-50 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold mb-2">🙏 Request New Item</h3>
                                <p className="text-gray-600 mb-4">Browse available donations and make a request</p>
                                <Link to="/recipient/request-item">
                                    <Button>Browse Items</Button>
                                </Link>
                            </div>
                            <div className="text-6xl opacity-20">🎁</div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold mb-2">📋 My Requests</h3>
                                <p className="text-gray-600 mb-4">Track the status of your requests</p>
                                <Link to="/recipient/my-requests">
                                    <Button variant="outline">View Requests</Button>
                                </Link>
                            </div>
                            <div className="text-6xl opacity-20">📊</div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recommended for You */}
            {recommendedItems.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>✨ Recommended for You</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-3 gap-4">
                            {recommendedItems.map((item) => (
                                <div key={item.id} className="border-2 border-purple-200 rounded-lg p-4 hover:shadow-lg transition-shadow bg-gradient-to-br from-purple-50 to-pink-50">
                                    <div className="text-4xl mb-2">{getCategoryIcon(item.category)}</div>
                                    <h4 className="font-bold text-lg mb-1">{item.name}</h4>
                                    <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                                            {item.quantity} available
                                        </span>
                                        <Link to="/recipient/request-item">
                                            <Button size="sm" variant="outline">Request</Button>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Available Items Gallery */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>🎁 Available Items</CardTitle>
                        <Link to="/recipient/request-item">
                            <Button variant="ghost" size="sm">View All →</Button>
                        </Link>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                        {availableItems.map((item) => (
                            <div key={item.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow bg-white">
                                <div className="text-4xl mb-2">{getCategoryIcon(item.category)}</div>
                                <h4 className="font-bold text-lg mb-1">{item.name}</h4>
                                <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>
                                <div className="flex items-center justify-between mt-3">
                                    <div>
                                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{item.category}</span>
                                        <div className="text-xs text-gray-500 mt-1">{item.quantity} available</div>
                                    </div>
                                    <Link to="/recipient/request-item">
                                        <Button size="sm">Request</Button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                    {availableItems.length === 0 && (
                        <p className="text-center text-gray-500 py-8">No items available at the moment. Check back soon!</p>
                    )}
                </CardContent>
            </Card>

            {/* Request Status Timeline */}
            {myRequests.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>📈 Recent Request Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {myRequests.map((request) => (
                                <div key={request.id} className="border rounded-lg p-4 bg-gray-50">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <h4 className="font-bold">{request.itemName || 'Item Request'}</h4>
                                            <p className="text-sm text-gray-600">Quantity: {request.quantity}</p>
                                            <p className="text-xs text-gray-500 italic">"{request.reason}"</p>
                                        </div>
                                        <div className={`px-3 py-1 rounded-full text-sm font-semibold ${request.status === 'approved' ? 'bg-green-100 text-green-800' :
                                            request.status === 'rejected' ? 'bg-orange-100 text-orange-800' :
                                                'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {request.status.toUpperCase()}
                                        </div>
                                    </div>

                                    {/* Progress Steps */}
                                    <div className="flex items-center justify-between mt-4">
                                        {getStatusSteps(request.status).map((step, index) => (
                                            <div key={index} className="flex items-center flex-1">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.active ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                                                    }`}>
                                                    {step.active ? '✓' : index + 1}
                                                </div>
                                                <div className="flex-1 text-center">
                                                    <div className={`text-xs ${step.active ? 'font-semibold text-green-700' : 'text-gray-500'}`}>
                                                        {step.label}
                                                    </div>
                                                </div>
                                                {index < getStatusSteps(request.status).length - 1 && (
                                                    <div className={`h-1 flex-1 ${step.active ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Gratitude Section */}
            <Card className="bg-gradient-to-r from-pink-50 to-purple-50 border-2 border-pink-200">
                <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">💝</div>
                    <h3 className="text-2xl font-bold mb-2">Thank You to All Our Donors</h3>
                    <p className="text-gray-700 mb-4">
                        Your generosity makes a real difference in our lives. We are forever grateful for your kindness and support.
                    </p>
                    <Link to="/leaderboard">
                        <Button variant="outline">View Donor Leaderboard</Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
}
