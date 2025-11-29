import { useEffect, useState } from 'react';
import axios from 'axios';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';

export default function ManageItems() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const response = await axios.get('http://localhost:3001/items');
            setItems(response.data);
        } catch (error) {
            console.error("Error fetching items:", error);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.patch(`http://localhost:3001/items/${id}`, { status });
            setItems(items.map(item => item.id === id ? { ...item, status } : item));
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Manage Donations</h1>
            <div className="grid gap-4">
                {items.map((item) => (
                    <Card key={item.id}>
                        <CardContent className="flex justify-between items-center p-6">
                            <div>
                                <h3 className="font-bold text-lg">{item.name}</h3>
                                <p className="text-sm text-gray-500">Donor ID: {item.donorId} | Qty: {item.quantity}</p>
                                <p className="text-gray-700">{item.description}</p>
                                <p className="text-xs text-gray-400 mt-1">Status: <span className={`font-bold ${item.status === 'approved' ? 'text-green-600' :
                                    item.status === 'rejected' ? 'text-orange-600' : 'text-yellow-600'
                                    }`}>{item.status.toUpperCase()}</span></p>
                            </div>
                            <div className="flex gap-2">
                                {item.status === 'pending' && (
                                    <>
                                        <Button size="sm" onClick={() => updateStatus(item.id, 'approved')} className="bg-green-600 hover:bg-green-700">Approve</Button>
                                        <Button size="sm" variant="danger" onClick={() => updateStatus(item.id, 'rejected')}>Reject</Button>
                                    </>
                                )}
                                {item.status !== 'pending' && (
                                    <Button size="sm" variant="outline" onClick={() => updateStatus(item.id, 'pending')}>Reset</Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {items.length === 0 && <p className="text-center text-gray-500">No items found.</p>}
            </div>
        </div>
    );
}
