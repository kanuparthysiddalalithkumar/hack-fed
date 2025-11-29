import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { localStorageAPI } from '../../services/localStorage';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useNavigate } from 'react-router-dom';

export default function RequestItem() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [availableItems, setAvailableItems] = useState([]);
    const [donors, setDonors] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [quantity, setQuantity] = useState('');
    const [reason, setReason] = useState('');

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const [items, users] = await Promise.all([
                localStorageAPI.items.getAll({ status: 'approved' }),
                localStorageAPI.users.getAll({ role: 'donor' })
            ]);

            setAvailableItems(items.filter(item => item.quantity > 0));
            setDonors(users);
        } catch (error) {
            console.error("Error fetching items:", error);
        }
    };

    const getDonorName = (donorId) => {
        const donor = donors.find(d => d.id === donorId);
        return donor?.name || 'Anonymous';
    };

    const getCategoryIcon = (category) => {
        const icons = {
            food: '🍲',
            clothes: '👕',
            education: '📚',
            medical: '🏥',
            medicine: '💊',
            others: '📦'
        };
        return icons[category] || icons.others;
    };

    const handleRequest = async () => {
        if (!selectedItem) {
            alert('Please select an item');
            return;
        }
        if (!quantity || quantity <= 0) {
            alert('Please enter a valid quantity');
            return;
        }
        if (parseInt(quantity) > selectedItem.quantity) {
            alert(`Only ${selectedItem.quantity} available`);
            return;
        }
        if (!reason.trim()) {
            alert('Please provide a reason for your request');
            return;
        }

        try {
            await localStorageAPI.requests.create({
                itemId: selectedItem.id,
                recipientId: user.id,
                itemName: selectedItem.name,
                quantity: parseInt(quantity),
                reason,
                status: 'pending',
                date: new Date().toISOString().split('T')[0]
            });

            alert('✅ Request submitted successfully!');
            navigate('/recipient/my-requests');
        } catch (error) {
            console.error("Error requesting item:", error);
            alert('Failed to submit request');
        }
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">📦 Request Donated Items</h1>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Available Items Grid */}
                <div className="md:col-span-2">
                    <h2 className="text-xl font-semibold mb-4">Available Donations ({availableItems.length})</h2>

                    {availableItems.length === 0 ? (
                        <Card>
                            <CardContent className="p-12 text-center">
                                <div className="text-6xl mb-4">📭</div>
                                <p className="text-gray-500">No items available at the moment</p>
                                <p className="text-sm text-gray-400 mt-2">Check back later for new donations</p>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid sm:grid-cols-2 gap-4">
                            {availableItems.map((item) => (
                                <Card
                                    key={item.id}
                                    className={`cursor-pointer transition-all hover:shadow-lg ${selectedItem?.id === item.id ? 'border-2 border-blue-500 shadow-lg' : ''
                                        }`}
                                    onClick={() => setSelectedItem(item)}
                                >
                                    <CardContent className="p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="text-4xl">{getCategoryIcon(item.category)}</div>
                                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                                {item.category}
                                            </span>
                                        </div>

                                        <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>

                                        <div className="flex items-center justify-between text-sm">
                                            <div>
                                                <div className="text-gray-500">Donated by</div>
                                                <div className="font-semibold text-green-600">{getDonorName(item.donorId)}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-bold text-blue-600">{item.quantity}</div>
                                                <div className="text-xs text-gray-500">available</div>
                                            </div>
                                        </div>

                                        <div className="mt-3 text-xs text-gray-400">
                                            Posted: {item.date}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>

                {/* Request Form */}
                <div>
                    <Card className="sticky top-6">
                        <CardHeader>
                            <CardTitle>
                                {selectedItem ? '✍️ Submit Request' : '👈 Select an Item'}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {!selectedItem ? (
                                <div className="text-center py-8 text-gray-500">
                                    <div className="text-4xl mb-2">👈</div>
                                    <p>Click on an item from the list to request it</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {/* Selected Item Info */}
                                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-3xl">{getCategoryIcon(selectedItem.category)}</span>
                                            <div>
                                                <div className="font-bold">{selectedItem.name}</div>
                                                <div className="text-sm text-gray-600">by {getDonorName(selectedItem.donorId)}</div>
                                            </div>
                                        </div>
                                        <div className="text-sm text-gray-600">{selectedItem.description}</div>
                                        <div className="mt-2 text-sm">
                                            <span className="font-semibold text-blue-600">{selectedItem.quantity} available</span>
                                        </div>
                                    </div>

                                    {/* Quantity Input */}
                                    <div className="space-y-2">
                                        <Label htmlFor="quantity">Quantity Needed</Label>
                                        <Input
                                            id="quantity"
                                            type="number"
                                            value={quantity}
                                            onChange={(e) => setQuantity(e.target.value)}
                                            placeholder="Enter quantity"
                                            max={selectedItem.quantity}
                                            min="1"
                                        />
                                        <p className="text-xs text-gray-500">Max: {selectedItem.quantity}</p>
                                    </div>

                                    {/* Reason Textarea */}
                                    <div className="space-y-2">
                                        <Label htmlFor="reason">Reason for Request</Label>
                                        <textarea
                                            id="reason"
                                            value={reason}
                                            onChange={(e) => setReason(e.target.value)}
                                            className="flex min-h-[100px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                            placeholder="Explain why you need this item..."
                                        />
                                    </div>

                                    {/* Submit Button */}
                                    <Button onClick={handleRequest} className="w-full" size="lg">
                                        📤 Submit Request
                                    </Button>

                                    <Button
                                        onClick={() => {
                                            setSelectedItem(null);
                                            setQuantity('');
                                            setReason('');
                                        }}
                                        variant="outline"
                                        className="w-full"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
