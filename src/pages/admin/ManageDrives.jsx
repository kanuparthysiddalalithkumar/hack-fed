import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

export default function ManageDrives() {
    const [drives, setDrives] = useState([]);
    const { register, handleSubmit, reset } = useForm();

    useEffect(() => {
        fetchDrives();
    }, []);

    const fetchDrives = async () => {
        try {
            const response = await axios.get('http://localhost:3001/drives');
            setDrives(response.data);
        } catch (error) {
            console.error("Error fetching drives:", error);
        }
    };

    const onSubmit = async (data) => {
        try {
            const response = await axios.post('http://localhost:3001/drives', {
                ...data,
                status: 'active'
            });
            setDrives([...drives, response.data]);
            reset();
        } catch (error) {
            console.error("Error creating drive:", error);
        }
    };

    const deleteDrive = async (id) => {
        if (confirm('Are you sure?')) {
            try {
                await axios.delete(`http://localhost:3001/drives/${id}`);
                setDrives(drives.filter(d => d.id !== id));
            } catch (error) {
                console.error("Error deleting drive:", error);
            }
        }
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Manage Donation Drives</h1>

            <div className="grid md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Create New Drive</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Drive Title</Label>
                                <Input id="title" {...register('title', { required: true })} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <textarea
                                    id="description"
                                    {...register('description', { required: true })}
                                    className="flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="startDate">Start Date</Label>
                                    <Input id="startDate" type="date" {...register('startDate', { required: true })} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="endDate">End Date</Label>
                                    <Input id="endDate" type="date" {...register('endDate', { required: true })} />
                                </div>
                            </div>
                            <Button type="submit">Create Drive</Button>
                        </form>
                    </CardContent>
                </Card>

                <div className="space-y-4">
                    {drives.map((drive) => (
                        <Card key={drive.id}>
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-lg">{drive.title}</h3>
                                        <p className="text-sm text-gray-500">{drive.startDate} to {drive.endDate}</p>
                                        <p className="text-gray-700 mt-2">{drive.description}</p>
                                    </div>
                                    <Button variant="danger" size="sm" onClick={() => deleteDrive(drive.id)}>Delete</Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                    {drives.length === 0 && <p className="text-center text-gray-500">No active drives.</p>}
                </div>
            </div>
        </div>
    );
}
