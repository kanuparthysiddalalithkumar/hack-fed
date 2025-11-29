import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        users: 0,
        items: 0,
        requests: 0,
        pendingItems: 0,
        pendingRequests: 0
    });
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersRes, itemsRes, requestsRes] = await Promise.all([
                    axios.get('http://localhost:3001/users'),
                    axios.get('http://localhost:3001/items'),
                    axios.get('http://localhost:3001/requests')
                ]);

                const items = itemsRes.data;
                const requests = requestsRes.data;

                setStats({
                    users: usersRes.data.length,
                    items: items.length,
                    requests: requests.length,
                    pendingItems: items.filter(i => i.status === 'pending').length,
                    pendingRequests: requests.filter(r => r.status === 'pending').length
                });

                setChartData([
                    { name: 'Items', total: items.length, pending: items.filter(i => i.status === 'pending').length, approved: items.filter(i => i.status === 'approved').length },
                    { name: 'Requests', total: requests.length, pending: requests.filter(r => r.status === 'pending').length, approved: requests.filter(r => r.status === 'approved').length },
                ]);

            } catch (error) {
                console.error("Error fetching admin stats:", error);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

            <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5 mb-8">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Total Users</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{stats.users}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Total Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{stats.items}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Total Requests</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{stats.requests}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Pending Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-yellow-600">{stats.pendingItems}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Pending Requests</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-yellow-600">{stats.pendingRequests}</div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
                <Card className="p-4">
                    <CardHeader>
                        <CardTitle>Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
                                <Bar dataKey="approved" fill="#10b981" name="Approved" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <div className="grid gap-4">
                    <Link to="/admin/items">
                        <Button className="w-full h-20 text-lg" variant="outline">Manage Items</Button>
                    </Link>
                    <Link to="/admin/requests">
                        <Button className="w-full h-20 text-lg" variant="outline">Manage Requests</Button>
                    </Link>
                    <Link to="/admin/drives">
                        <Button className="w-full h-20 text-lg" variant="outline">Manage Drives</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
