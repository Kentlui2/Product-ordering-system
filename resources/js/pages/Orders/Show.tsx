import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import orderRoutes from '@/routes/orders';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell
} from '@/components/ui/table';

interface Product {
    id: number;
    name: string;
}

interface OrderItem {
    id: number;
    product: Product;
    quantity: number;
    price: number;
    subtotal: number;
}

interface Order {
    id: number;
    status: string;
    total_amount: number;
    created_at: string;
    items: OrderItem[];
}

interface Props {
    order: Order;
}

const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
        completed: 'bg-green-100 text-green-800',
        pending: 'bg-yellow-100 text-yellow-800',
        cancelled: 'bg-red-100 text-red-800',
        processing: 'bg-blue-100 text-blue-800',
    };
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[status] ?? 'bg-gray-100 text-gray-800'}`}>
            {status}
        </span>
    );
};

export default function Show({ order }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Orders', href: orderRoutes.index().url },
        { title: `Order #${order.id}`, href: orderRoutes.show(order.id).url },
    ];

    const { put, processing } = useForm({ status: 'cancelled' });

    const handleCancel = () => {
        put(orderRoutes.update(order.id).url);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Order #${order.id}`} />
            <div className="p-6">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Order #{order.id}</h1>
                        <p className="text-muted-foreground text-sm mt-1">
                            {new Date(order.created_at).toLocaleDateString()}
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        {statusBadge(order.status)}
                        {order.status === 'pending' && (
                            <Button
                                variant="destructive"
                                size="sm"
                                onClick={handleCancel}
                                disabled={processing}
                            >
                                Cancel Order
                            </Button>
                        )}
                    </div>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Quantity</TableHead>
                                <TableHead>Subtotal</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {order.items.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.product.name}</TableCell>
                                    <TableCell>₱{item.price}</TableCell>
                                    <TableCell>{item.quantity}</TableCell>
                                    <TableCell>₱{item.subtotal}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <div className="mt-4 text-right font-bold text-lg">
                    Total: ₱{order.total_amount}
                </div>

                <div className="mt-4">
                    <Link href={orderRoutes.index().url}>
                        <Button variant="outline">Back to Orders</Button>
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}