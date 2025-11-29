import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Link } from 'react-router-dom';

export default function MyItems() {
    const { user } = useAuth();
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await axios.get(`http://localhost:3001/items?donorId=${user.id}`);
                setItems(response.data);
            } catch (error) {
                console.error("Error fetching items:", error);
            }
        };
        if (user) fetchItems();
    }, [user]);

    const handleDelete = async (id) => {
        if (confirm('Are you sure you want to delete this item?')) {
            try {
                await axios.delete(`http://localhost:3001/items/${id}`);
                setItems(items.filter(item => item.id !== id));
            } catch (error) {
                console.error("Error deleting item:", error);
            }
        }
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">My Donations</h1>
                <Link to="/donor/add-item">
                    <Button>Donate New Item</Button>
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                    <Card key={item.id}>
                        <CardHeader>
                            <CardTitle className="flex justify-between items-center">
                                <span>{item.name}</span>
                                <span className={`text-sm px-2 py-1 rounded-full ${item.status === 'approved' ? 'bg-green-100 text-green-800' :
                                    item.status === 'rejected' ? 'bg-orange-100 text-orange-800' :
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                                </span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-gray-500 mb-2">Category: {item.category}</p>
                            <p className="text-sm text-gray-500 mb-2">Quantity: {item.quantity}</p>
                            <p className="text-gray-700 mb-4">{item.description}</p>
                            <div className="flex justify-end gap-2">
                                <Button variant="danger" size="sm" onClick={() => handleDelete(item.id)}>Delete</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {items.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        You haven't donated any items yet.
                    </div>
                )}
            </div>
        </div>
    );
}
