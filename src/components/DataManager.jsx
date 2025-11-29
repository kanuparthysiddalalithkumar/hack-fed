import { useState, useEffect } from 'react';
import { localStorageAPI } from '../services/localStorage';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export default function DataManager() {
    const [activeTab, setActiveTab] = useState('users');
    const [data, setData] = useState([]);
    const [expandedRow, setExpandedRow] = useState(null);

    const tabs = [
        { id: 'users', label: '👥 Users', key: 'donation_users' },
        { id: 'items', label: '📦 Items', key: 'donation_items' },
        { id: 'requests', label: '📋 Requests', key: 'donation_requests' },
        { id: 'drives', label: '🎯 Drives', key: 'donation_drives' },
        { id: 'stories', label: '⭐ Success Stories', key: 'donation_success_stories' }
    ];

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const loadData = () => {
        const currentTab = tabs.find(t => t.id === activeTab);
        const storedData = JSON.parse(localStorage.getItem(currentTab.key) || '[]');
        setData(storedData);
    };

    const deleteItem = (id) => {
        if (confirm('Are you sure you want to delete this item?')) {
            const currentTab = tabs.find(t => t.id === activeTab);
            const filtered = data.filter(item => item.id !== id);
            localStorage.setItem(currentTab.key, JSON.stringify(filtered));
            loadData();
        }
    };

    const clearAll = () => {
        if (confirm('⚠️ This will DELETE ALL data and reset to defaults. Are you sure?')) {
            localStorage.clear();
            localStorageAPI.init();
            loadData();
            alert('✅ Data reset to defaults!');
        }
    };

    const exportData = () => {
        const currentTab = tabs.find(t => t.id === activeTab);
        const dataStr = JSON.stringify(data, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${activeTab}_data.json`;
        link.click();
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold mb-2">🗄️ LocalStorage Data Manager</h1>
                <p className="text-gray-600">MongoDB-like interface to view and manage your application data</p>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-5 gap-4 mb-6">
                {tabs.map(tab => {
                    const count = JSON.parse(localStorage.getItem(tab.key) || '[]').length;
                    return (
                        <Card key={tab.id} className={`cursor-pointer transition-all ${activeTab === tab.id ? 'border-2 border-blue-500 shadow-lg' : 'hover:shadow-md'}`} onClick={() => setActiveTab(tab.id)}>
                            <CardContent className="p-4 text-center">
                                <div className="text-2xl mb-1">{count}</div>
                                <div className="text-xs text-gray-600">{tab.label}</div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-4 overflow-x-auto">
                {tabs.map(tab => (
                    <Button
                        key={tab.id}
                        variant={activeTab === tab.id ? 'primary' : 'outline'}
                        onClick={() => setActiveTab(tab.id)}
                        className="whitespace-nowrap"
                    >
                        {tab.label}
                    </Button>
                ))}
            </div>

            {/* Actions */}
            <div className="flex gap-2 mb-4">
                <Button onClick={loadData} variant="outline" size="sm">🔄 Refresh</Button>
                <Button onClick={exportData} variant="outline" size="sm">💾 Export JSON</Button>
                <Button onClick={clearAll} variant="danger" size="sm">🗑️ Reset All Data</Button>
            </div>

            {/* Data Table */}
            <Card>
                <CardHeader>
                    <CardTitle>
                        {tabs.find(t => t.id === activeTab)?.label} Data ({data.length} records)
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {data.length === 0 ? (
                        <div className="text-center py-12 text-gray-500">
                            <div className="text-4xl mb-2">📭</div>
                            <div>No data found</div>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {data.map((item, index) => (
                                <div key={item.id || index} className="border rounded-lg">
                                    <div
                                        className="p-4 hover:bg-gray-50 cursor-pointer flex items-center justify-between"
                                        onClick={() => setExpandedRow(expandedRow === item.id ? null : item.id)}
                                    >
                                        <div className="flex-1">
                                            <div className="font-mono text-sm text-gray-500">ID: {item.id || item._id}</div>
                                            <div className="font-semibold">
                                                {item.name || item.title || item.email || item.itemName || item.story?.substring(0, 50)}
                                            </div>
                                            {item.role && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{item.role}</span>}
                                            {item.status && <span className={`text-xs px-2 py-1 rounded ml-2 ${item.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                item.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-orange-100 text-orange-800'
                                                }`}>{item.status}</span>}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Button
                                                size="sm"
                                                variant="danger"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteItem(item.id || item._id);
                                                }}
                                            >
                                                🗑️
                                            </Button>
                                            <div className="text-gray-400">
                                                {expandedRow === item.id ? '▼' : '▶'}
                                            </div>
                                        </div>
                                    </div>

                                    {expandedRow === item.id && (
                                        <div className="p-4 bg-gray-50 border-t">
                                            <pre className="text-xs overflow-x-auto bg-gray-900 text-green-400 p-4 rounded">
                                                {JSON.stringify(item, null, 2)}
                                            </pre>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Storage Info */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="font-semibold mb-2">ℹ️ Storage Information</div>
                <div className="text-sm text-gray-700 space-y-1">
                    <div>• Data is stored in your browser's localStorage</div>
                    <div>• Changes persist across browser sessions</div>
                    <div>• Clearing browser data will reset everything</div>
                    <div>• Each tab shows real-time data from localStorage</div>
                </div>
            </div>
        </div>
    );
}
