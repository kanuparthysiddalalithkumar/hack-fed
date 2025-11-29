import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

export default function Leaderboard() {
    const [topDonors, setTopDonors] = useState([]);

    useEffect(() => {
        fetchLeaderboard();
    }, []);

    const fetchLeaderboard = async () => {
        try {
            const [itemsRes, usersRes] = await Promise.all([
                axios.get('http://localhost:3001/items?status=approved'),
                axios.get('http://localhost:3001/users?role=donor')
            ]);

            // Calculate total donations per donor
            const donorStats = usersRes.data.map(donor => {
                const donations = itemsRes.data.filter(item => item.donorId === donor.id);
                const totalQuantity = donations.reduce((sum, item) => sum + item.quantity, 0);
                const totalItems = donations.length;
                return {
                    ...donor,
                    totalQuantity,
                    totalItems
                };
            });

            // Sort by total quantity and take top 10
            const sorted = donorStats
                .filter(d => d.totalQuantity > 0)
                .sort((a, b) => b.totalQuantity - a.totalQuantity)
                .slice(0, 10);

            setTopDonors(sorted);
        } catch (error) {
            console.error("Error fetching leaderboard:", error);
        }
    };

    const getMedalEmoji = (rank) => {
        if (rank === 0) return '🥇';
        if (rank === 1) return '🥈';
        if (rank === 2) return '🥉';
        return `#${rank + 1}`;
    };

    const getRankColor = (rank) => {
        if (rank === 0) return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
        if (rank === 1) return 'bg-gradient-to-r from-gray-300 to-gray-500';
        if (rank === 2) return 'bg-gradient-to-r from-orange-400 to-orange-600';
        return 'bg-gradient-to-r from-blue-400 to-blue-600';
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold mb-2">🏆 Donor Leaderboard</h1>
                <p className="text-gray-600">Celebrating our most generous donors</p>
            </div>

            <div className="space-y-4">
                {topDonors.map((donor, index) => (
                    <Card
                        key={donor.id}
                        className={`hover:shadow-xl transition-all ${index < 3 ? 'border-2' : ''} ${index === 0 ? 'border-yellow-400' :
                                index === 1 ? 'border-gray-400' :
                                    index === 2 ? 'border-orange-400' : ''
                            }`}
                    >
                        <CardContent className="p-6">
                            <div className="flex items-center gap-6">
                                {/* Rank Badge */}
                                <div className={`w-16 h-16 rounded-full ${getRankColor(index)} flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                                    {getMedalEmoji(index)}
                                </div>

                                {/* Donor Info */}
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold">{donor.name}</h3>
                                    <p className="text-gray-600 text-sm">{donor.email}</p>
                                </div>

                                {/* Stats */}
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-blue-600">{donor.totalQuantity}</div>
                                    <div className="text-sm text-gray-600">Items Donated</div>
                                    <div className="text-xs text-gray-500 mt-1">{donor.totalItems} donations</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {topDonors.length === 0 && (
                    <Card>
                        <CardContent className="p-12 text-center">
                            <p className="text-gray-500">No donations yet. Be the first to donate!</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
