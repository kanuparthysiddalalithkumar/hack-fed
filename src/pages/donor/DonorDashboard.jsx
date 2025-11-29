import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function DonorDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0 });
    const [items, setItems] = useState([]);
    const [matchedRequests, setMatchedRequests] = useState([]);
    const [badges, setBadges] = useState([]);
    const [impactStats, setImpactStats] = useState({ livesHelped: 0, totalQuantity: 0 });

    useEffect(() => {
        if (user) {
            fetchStats();
            fetchMatchedRequests();
        }
    }, [user]);

    const fetchStats = async () => {
        try {
            const response = await axios.get(`http://localhost:3001/items?donorId=${user.id}`);
            const donorItems = response.data;

            setItems(donorItems);
            setStats({
                total: donorItems.length,
                pending: donorItems.filter(item => item.status === 'pending').length,
                approved: donorItems.filter(item => item.status === 'approved').length
            });

            const totalQuantity = donorItems
                .filter(item => item.status === 'approved')
                .reduce((sum, item) => sum + item.quantity, 0);

            setImpactStats({
                livesHelped: totalQuantity * 3, // Estimate 3 lives per item
                totalQuantity
            });

            // Calculate badges
            const earnedBadges = [];
            if (donorItems.length >= 1) earnedBadges.push({ name: 'First Donation', icon: '🎉', color: 'bg-blue-500' });
            if (donorItems.length >= 5) earnedBadges.push({ name: '5 Donations', icon: '⭐', color: 'bg-purple-500' });
            if (donorItems.length >= 10) earnedBadges.push({ name: 'Super Donor', icon: '🏆', color: 'bg-yellow-500' });
            if (totalQuantity >= 50) earnedBadges.push({ name: 'Generous Heart', icon: '❤️', color: 'bg-orange-500' });
            if (totalQuantity >= 100) earnedBadges.push({ name: 'Community Hero', icon: '🦸', color: 'bg-green-500' });
            setBadges(earnedBadges);
        } catch (error) {
            console.error("Error fetching stats:", error);
        }
    };

    const fetchMatchedRequests = async () => {
        try {
            const [itemsRes, requestsRes, usersRes] = await Promise.all([
                axios.get(`http://localhost:3001/items?donorId=${user.id}&status=approved`),
                axios.get('http://localhost:3001/requests?status=approved'),
                axios.get('http://localhost:3001/users')
            ]);

            const myApprovedItems = itemsRes.data;
            const approvedRequests = requestsRes.data;

            const matched = approvedRequests
                .filter(req => myApprovedItems.some(item => item.id === req.itemId))
                .map(req => {
                    const recipient = usersRes.data.find(u => u.id === req.recipientId);
                    const item = myApprovedItems.find(i => i.id === req.itemId);
                    return {
                        ...req,
                        recipientName: recipient?.name || 'Anonymous',
                        itemName: item?.name || 'Item'
                    };
                })
                .slice(0, 5);

            setMatchedRequests(matched);
        } catch (error) {
            console.error("Error fetching matched requests:", error);
        }
    };

    const categoryData = items.reduce((acc, item) => {
        const existing = acc.find(a => a.category === item.category);
        if (existing) {
            existing.quantity += item.quantity;
        } else {
            acc.push({ category: item.category, quantity: item.quantity });
        }
        return acc;
    }, []);

    const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            {/* Welcome Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg shadow-lg">
                <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}! 👋</h1>
                <p className="text-blue-100">Thank you for making a difference in people's lives</p>
            </div>

            {/* Impact Stats */}
            <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-t-4 border-blue-500 hover:shadow-xl transition-shadow">
                    <CardContent className="p-6 text-center">
                        <div className="text-5xl font-bold text-blue-600 mb-2">{impactStats.livesHelped}+</div>
                        <div className="text-gray-600 font-medium">Lives Helped</div>
                        <div className="text-xs text-gray-500 mt-1">Through your donations</div>
                    </CardContent>
                </Card>
                <Card className="border-t-4 border-green-500 hover:shadow-xl transition-shadow">
                    <CardContent className="p-6 text-center">
                        <div className="text-5xl font-bold text-green-600 mb-2">{impactStats.totalQuantity}</div>
                        <div className="text-gray-600 font-medium">Items Donated</div>
                        <div className="text-xs text-gray-500 mt-1">Approved contributions</div>
                    </CardContent>
                </Card>
                <Card className="border-t-4 border-purple-500 hover:shadow-xl transition-shadow">
                    <CardContent className="p-6 text-center">
                        <div className="text-5xl font-bold text-purple-600 mb-2">{stats.total}</div>
                        <div className="text-gray-600 font-medium">Total Donations</div>
                        <div className="text-xs text-gray-500 mt-1">Lifetime contributions</div>
                    </CardContent>
                </Card>
            </div>

            {/* Achievement Badges */}
            {badges.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>🏅 Your Achievements</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-4">
                            {badges.map((badge, index) => (
                                <div key={index} className={`${badge.color} text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 transform hover:scale-105 transition-transform`}>
                                    <span className="text-3xl">{badge.icon}</span>
                                    <span className="font-semibold">{badge.name}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold mb-2">📦 Donate New Item</h3>
                                <p className="text-gray-600 mb-4">Share what you can to help those in need</p>
                                <Link to="/donor/add-item">
                                    <Button>Start Donating</Button>
                                </Link>
                            </div>
                            <div className="text-6xl opacity-20">🎁</div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-teal-50 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold mb-2">📋 View My Items</h3>
                                <p className="text-gray-600 mb-4">Track your donation history and status</p>
                                <Link to="/donor/my-items">
                                    <Button variant="outline">View Items</Button>
                                </Link>
                            </div>
                            <div className="text-6xl opacity-20">📊</div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Category Distribution Chart */}
            {categoryData.length > 0 && (
                <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>📊 Donation Categories</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={categoryData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="category" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar dataKey="quantity" fill="#3b82f6" />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>🎯 Category Distribution</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={(entry) => entry.category}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="quantity"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Matched Requests */}
            {matchedRequests.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>💝 People You've Helped</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {matchedRequests.map((request) => (
                                <div key={request.id} className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                                            {request.recipientName.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="font-semibold">{request.recipientName}</div>
                                            <div className="text-sm text-gray-600">Received {request.quantity} {request.itemName}</div>
                                            <div className="text-xs text-gray-500 italic">"{request.reason}"</div>
                                        </div>
                                    </div>
                                    <div className="text-2xl">✅</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Recent Activity Timeline */}
            {items.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>📅 Recent Donation Timeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {items.slice(0, 5).map((item, index) => (
                                <div key={item.id} className="flex items-start gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.status === 'approved' ? 'bg-green-500' : 'bg-yellow-500'
                                        } text-white font-bold`}>
                                        {index + 1}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <div className="font-semibold">{item.name}</div>
                                            <div className="text-sm text-gray-500">{item.date}</div>
                                        </div>
                                        <div className="text-sm text-gray-600">Quantity: {item.quantity} • Category: {item.category}</div>
                                        <div className={`inline-block text-xs px-2 py-1 rounded mt-1 ${item.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {item.status.toUpperCase()}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
