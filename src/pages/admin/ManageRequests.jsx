import { useEffect, useState } from 'react';
import axios from 'axios';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';

export default function ManageRequests() {
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const response = await axios.get('http://localhost:3001/requests');
            setRequests(response.data);
        } catch (error) {
            console.error("Error fetching requests:", error);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.patch(`http://localhost:3001/requests/${id}`, { status });
            setRequests(requests.map(req => req.id === id ? { ...req, status } : req));
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Manage Requests</h1>
            <div className="grid gap-4">
                {requests.map((request) => (
                    <Card key={request.id}>
                        <CardContent className="flex justify-between items-center p-6">
                            <div>
                                <h3 className="font-bold text-lg">{request.itemName}</h3>
                                <p className="text-sm text-gray-500">Recipient ID: {request.recipientId} | Qty: {request.quantity}</p>
                                <p className="text-gray-700">Reason: {request.reason}</p>
                                <p className="text-xs text-gray-400 mt-1">Status: <span className={`font-bold ${request.status === 'approved' ? 'text-green-600' :
                                    request.status === 'rejected' ? 'text-orange-600' : 'text-yellow-600'
                                    }`}>{request.status.toUpperCase()}</span></p>
                            </div>
                            <div className="flex gap-2">
                                {request.status === 'pending' && (
                                    <>
                                        <Button size="sm" onClick={() => updateStatus(request.id, 'approved')} className="bg-green-600 hover:bg-green-700">Approve</Button>
                                        <Button size="sm" variant="danger" onClick={() => updateStatus(request.id, 'rejected')}>Reject</Button>
                                    </>
                                )}
                                {request.status !== 'pending' && (
                                    <Button size="sm" variant="outline" onClick={() => updateStatus(request.id, 'pending')}>Reset</Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {requests.length === 0 && <p className="text-center text-gray-500">No requests found.</p>}
            </div>
        </div>
    );
}
