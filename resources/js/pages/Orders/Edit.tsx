import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import orderRoutes from '@/routes/orders';
import { Button } from '@/components/ui/button';
import { FieldDescription, FieldGroup, FieldLabel, FieldLegend } from '@/components/ui/field';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CircleAlert } from 'lucide-react';

interface Order {
    id: number;
    status: string;
    total_amount: number;
}

interface Props {
    order: Order;
}

export default function Edit({ order }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Orders', href: orderRoutes.index().url },
        { title: `Edit Order #${order.id}`, href: orderRoutes.edit(order.id).url },
    ];

    const { data, setData, put, processing, errors } = useForm({
        status: order.status,
    });

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        put(orderRoutes.update(order.id).url);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Order #${order.id}`} />
            <div className="w-full max-w-md">
                <form onSubmit={handleUpdate} className="m-8">
                    {Object.keys(errors).length > 0 && (
                        <Alert className="mb-5">
                            <CircleAlert />
                            <AlertTitle>Errors!</AlertTitle>
                            <AlertDescription>
                                {Object.entries(errors).map(([key, message]) => (
                                    <li key={key}>{message as string}</li>
                                ))}
                            </AlertDescription>
                        </Alert>
                    )}

                    <FieldLegend>Edit Order #{order.id}</FieldLegend>
                    <FieldDescription>Update order status below</FieldDescription>

                    <FieldGroup className="mt-8">
                        <div>
                            <FieldLabel className="mb-3">Status</FieldLabel>
                            <select
                                className="w-full border rounded px-3 py-2"
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value)}
                            >
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                    </FieldGroup>

                    <Button className="mt-5" disabled={processing}>Update Order</Button>
                </form>
            </div>
        </AppLayout>
    );
}