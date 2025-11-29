import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { localStorageAPI } from '../services/localStorage';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import DataManager from '../components/DataManager';

export default function Home() {
    const [stats, setStats] = useState({ totalDonations: 0, livesImpacted: 0, activeDrives: 0 });
    const [recentDonations, setRecentDonations] = useState([]);
    const [successStories, setSuccessStories] = useState([]);
    const [showDataManager, setShowDataManager] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [items, requests, drives, stories, users] = await Promise.all([
                localStorageAPI.items.getAll(),
                localStorageAPI.requests.getAll(),
                localStorageAPI.drives.getAll(),
                localStorageAPI.successStories.getAll(),
                localStorageAPI.users.getAll()
            ]);

            const approvedItems = items.filter(item => item.status === 'approved');
            const approvedRequests = requests.filter(req => req.status === 'approved');

            setStats({
                totalDonations: approvedItems.reduce((sum, item) => sum + item.quantity, 0),
                livesImpacted: approvedRequests.length * 4,
                activeDrives: drives.filter(d => d.status === 'active').length
            });

            // Get recent donations with donor names
            const recentItems = items
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 5)
                .map(item => {
                    const donor = users.find(u => u.id === item.donorId);
                    return { ...item, donorName: donor?.name || 'Anonymous' };
                });
            setRecentDonations(recentItems);
            setSuccessStories(stories);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    if (showDataManager) {
        return (
            <div>
                <div className="bg-white border-b p-4 sticky top-16 z-40">
                    <div className="max-w-7xl mx-auto flex justify-between items-center">
                        <h2 className="text-xl font-bold">Data Management Interface</h2>
                        <Button onClick={() => setShowDataManager(false)} variant="outline">
                            ← Back to Home
                        </Button>
                    </div>
                </div>
                <DataManager />
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            {/* Admin Data Access Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <Button
                    onClick={() => setShowDataManager(true)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-xl transition-all"
                    size="lg"
                >
                    🗄️ View Database
                </Button>
            </div>

            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h1 className="text-5xl font-bold mb-4 animate-fade-in">Make a Difference Today</h1>
                    <p className="text-xl mb-8 opacity-90">Connect donors with those in need. Every contribution counts.</p>
                    <div className="flex gap-4 justify-center">
                        <Link to="/register">
                            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                                Start Donating
                            </Button>
                        </Link>
                        <Link to="/register">
                            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                                Request Help
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card className="text-center border-t-4 border-blue-500">
                            <CardContent className="pt-6">
                                <div className="text-4xl font-bold text-blue-600 mb-2">{stats.totalDonations}+</div>
                                <div className="text-gray-600">Items Donated</div>
                            </CardContent>
                        </Card>
                        <Card className="text-center border-t-4 border-green-500">
                            <CardContent className="pt-6">
                                <div className="text-4xl font-bold text-green-600 mb-2">{stats.livesImpacted}+</div>
                                <div className="text-gray-600">Lives Impacted</div>
                            </CardContent>
                        </Card>
                        <Card className="text-center border-t-4 border-purple-500">
                            <CardContent className="pt-6">
                                <div className="text-4xl font-bold text-purple-600 mb-2">{stats.activeDrives}</div>
                                <div className="text-gray-600">Active Drives</div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Recent Donations */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">Recent Donations</h2>
                    <div className="space-y-4">
                        {recentDonations.map((donation) => (
                            <Card key={donation.id} className="hover:shadow-lg transition-shadow">
                                <CardContent className="p-4 flex justify-between items-center">
                                    <div>
                                        <div className="font-semibold text-lg">{donation.donorName}</div>
                                        <div className="text-gray-600">donated {donation.quantity} {donation.name}</div>
                                    </div>
                                    <div className="text-sm text-gray-500">{donation.date}</div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Success Stories */}
            <section className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">Success Stories</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {successStories.map((story) => (
                            <Card key={story.id} className="hover:shadow-lg transition-shadow">
                                <CardContent className="p-6">
                                    <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                                        {story.name.charAt(0)}
                                    </div>
                                    <h3 className="font-semibold text-lg mb-2 text-center">{story.name}</h3>
                                    <p className="text-gray-600 text-sm mb-3 italic">"{story.story}"</p>
                                    <p className="text-xs text-gray-500 text-center">{story.location}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-16 bg-gradient-to-r from-green-600 to-teal-600 text-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-4">Ready to Make an Impact?</h2>
                    <p className="text-lg mb-8">Join thousands of donors and recipients making a difference every day.</p>
                    <Link to="/register">
                        <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                            Get Started
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
