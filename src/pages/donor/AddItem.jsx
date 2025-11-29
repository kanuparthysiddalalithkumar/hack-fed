import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useNavigate } from 'react-router-dom';

const schema = yup.object({
    name: yup.string().required('Item name is required'),
    category: yup.string().required('Category is required'),
    quantity: yup.number().positive().integer().required('Quantity is required'),
    description: yup.string().required('Description is required'),
}).required();

export default function AddItem() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data) => {
        try {
            await axios.post('http://localhost:3001/items', {
                ...data,
                donorId: user.id,
                status: 'pending',
                date: new Date().toISOString().split('T')[0]
            });
            navigate('/donor/my-items');
        } catch (error) {
            console.error("Error adding item:", error);
        }
    };

    return (
        <div className="p-6">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Donate an Item</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Item Name</Label>
                            <Input id="name" {...register('name')} />
                            {errors.name && <p className="text-sm text-orange-500">{errors.name.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <select
                                id="category"
                                {...register('category')}
                                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                <option value="">Select Category</option>
                                <option value="food">Food</option>
                                <option value="clothes">Clothes</option>
                                <option value="medicine">Medicine</option>
                                <option value="others">Others</option>
                            </select>
                            {errors.category && <p className="text-sm text-orange-500">{errors.category.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="quantity">Quantity</Label>
                            <Input id="quantity" type="number" {...register('quantity')} />
                            {errors.quantity && <p className="text-sm text-orange-500">{errors.quantity.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <textarea
                                id="description"
                                {...register('description')}
                                className="flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            />
                            {errors.description && <p className="text-sm text-orange-500">{errors.description.message}</p>}
                        </div>
                        <Button type="submit">Donate Item</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
