import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

export default function MyRequests() {
    const { user } = useAuth();
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const response = await axios.get(`http://localhost:3001/requests?recipientId=${user.id}`);
                setRequests(response.data);
            } catch (error) {
                console.error("Error fetching requests:", error);
            }
        };
        if (user) fetchRequests();
    }, [user]);

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">My Requests</h1>
                <Link to="/recipient/request-item">
                    <Button>Request New Item</Button>
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {requests.map((request) => (
                    <Card key={request.id}>
                        <CardHeader>
                            <CardTitle className="flex justify-between items-center">
                                <span>{request.itemName}</span>
                                <span className={`text-sm px-2 py-1 rounded-full ${request.status === 'approved' ? 'bg-green-100 text-green-800' :
                                    request.status === 'rejected' ? 'bg-orange-100 text-orange-800' :
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                </span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-gray-500 mb-2">Quantity: {request.quantity}</p>
                            <p className="text-gray-700 mb-4">Reason: {request.reason}</p>
                            <p className="text-xs text-gray-400">Date: {request.date}</p>
                        </CardContent>
                    </Card>
                ))}
                {requests.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        You haven't made any requests yet.
                    </div>
                )}
            </div>
        </div>
    );
}
