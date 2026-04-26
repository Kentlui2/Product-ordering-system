import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import orderRoutes from '@/routes/orders';
import { Button } from '@/components/ui/button';
import { PlusCircle, Eye, Trash2Icon } from 'lucide-react';
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell
} from '@/components/ui/table';
import { useEffect, useState } from 'react';
import { toast, Toaster } from 'sonner';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Orders',
        href: orderRoutes.index().url,
    },
];

interface OrderItem {
    id: number;
    product_id: number;
    quantity: number;
    price: number;
    subtotal: number;
}

interface Order {
    id: number;
    user_id: number;
    total_amount: number;
    status: string;
    created_at: string;
    items: OrderItem[];
}

interface PageProps {
    orders: Order[];
    [key: string]: any;
    flash?: { message?: string; error?: string };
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

export default function Index() {
    const { orders, flash } = usePage<PageProps>().props;

    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    const { processing, delete: destroy } = useForm();

    const handleDeleteClick = (order: Order) => {
        setSelectedOrder(order);
        setIsDeleteDialogOpen(true);
    };

    useEffect(() => {
        if (flash?.message) toast.success(flash.message);
        if (flash?.error) toast.error(flash.error);
    }, [flash]);

    const confirmDelete = () => {
        if (!selectedOrder) return;
        destroy(orderRoutes.destroy(selectedOrder.id).url, {
            preserveScroll: true,
            onSuccess: () => setIsDeleteDialogOpen(false),
            onError: () => toast.error('Failed to delete the order'),
        });
    };

    if (!orders || orders.length === 0) {
        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Orders" />
                <div className="p-6 text-center">
                    <p className="mb-4 text-muted-foreground">No orders yet</p>
                    <Link href={orderRoutes.create().url}>
                        <Button>Create Order</Button>
                    </Link>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Orders" />
            <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Orders</h1>
                    <Link href={orderRoutes.create().url}>
                        <Button size="lg">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add New Order
                        </Button>
                    </Link>
                </div>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Total Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="font-medium">#{order.id}</TableCell>
                                    <TableCell>{order.user_id ?? 'Guest'}</TableCell>
                                    <TableCell>₱{order.total_amount}</TableCell>
                                    <TableCell>{statusBadge(order.status)}</TableCell>
                                    <TableCell>{new Date(order.created_at).toLocaleDateString()}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Link href={orderRoutes.show(order.id).url}>
                                                <Button size="sm" variant="outline">
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                            </Link>
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() => handleDeleteClick(order)}
                                                disabled={processing}
                                            >
                                                <Trash2Icon className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                    <AlertDialogTrigger asChild></AlertDialogTrigger>
                    <AlertDialogContent size="sm">
                        <AlertDialogHeader>
                            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                                <Trash2Icon />
                            </AlertDialogMedia>
                            <AlertDialogTitle>Delete Order #{selectedOrder?.id}</AlertDialogTitle>
                            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
                            <AlertDialogAction variant="destructive" onClick={confirmDelete}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
            <Toaster />
        </AppLayout>
    );
}