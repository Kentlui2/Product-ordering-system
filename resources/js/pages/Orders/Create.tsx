import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import orderRoutes from '@/routes/orders';
import { Button } from '@/components/ui/button';
import { FieldDescription, FieldGroup, FieldLabel, FieldLegend } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CircleAlert, PlusCircle, Trash2Icon } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
}

interface Item {
    product_id: string;
    quantity: number;
}

interface Props {
    products: Product[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Orders', href: orderRoutes.index().url },
    { title: 'Create a new order', href: orderRoutes.create().url },
];

export default function Create({ products }: Props) {
    const { data, setData, post, processing, errors } = useForm<{ items: Item[] }>({
        items: [{ product_id: '', quantity: 1 }],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(orderRoutes.store().url);
    };

    const addItem = () => {
        setData('items', [...data.items, { product_id: '', quantity: 1 }]);
    };

    const removeItem = (index: number) => {
        setData('items', data.items.filter((_, i) => i !== index));
    };

    const updateItem = (index: number, field: string, value: any) => {
        const updated = [...data.items];
        updated[index] = { ...updated[index], [field]: value };
        setData('items', updated);
    };

    const getProduct = (product_id: string) =>
        products.find((p) => p.id === Number(product_id));

    const getSubtotal = (item: Item) => {
        const product = getProduct(item.product_id);
        if (!product) return 0;
        return product.price * item.quantity;
    };

    const grandTotal = data.items.reduce((sum, item) => sum + getSubtotal(item), 0);

    const isStockExceeded = (item: Item) => {
        const product = getProduct(item.product_id);
        if (!product) return false;
        return item.quantity > product.stock;
    };

    const hasStockError = data.items.some(isStockExceeded);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Order" />
            <div className="w-full max-w-2xl">
                <form onSubmit={handleSubmit} className="m-8">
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

                    <FieldLegend>Create a new order</FieldLegend>
                    <FieldDescription>Add order items below</FieldDescription>

                    <FieldGroup className="mt-8">
                        {data.items.map((item, index) => {
                            const product = getProduct(item.product_id);
                            const subtotal = getSubtotal(item);
                            const stockError = isStockExceeded(item);

                            return (
                                <div key={index} className="rounded-md border p-4 mb-2">
                                    <div className="flex gap-2 items-end">
                                        <div className="flex-1">
                                            <FieldLabel className="mb-3">Product</FieldLabel>
                                            <select
                                                className="w-full border rounded px-3 py-2"
                                                value={item.product_id}
                                                onChange={(e) => updateItem(index, 'product_id', e.target.value)}
                                            >
                                                <option value="">Select a product</option>
                                                {products.map((product) => (
                                                    <option key={product.id} value={product.id}>
                                                        {product.name} — ₱{product.price} (Stock: {product.stock})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="w-24">
                                            <FieldLabel className="mb-3">Qty</FieldLabel>
                                            <Input
                                                type="number"
                                                min={1}
                                                value={item.quantity}
                                                onChange={(e) => updateItem(index, 'quantity', Number(e.target.value))}
                                            />
                                        </div>
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => removeItem(index)}
                                        >
                                            <Trash2Icon className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    {product && (
                                        <div className="mt-2 text-sm text-muted-foreground">
                                            Subtotal: ₱{subtotal.toFixed(2)}
                                        </div>
                                    )}
                                    {stockError && (
                                        <div className="mt-1 text-sm text-red-500">
                                            Not enough stock! Available: {product?.stock}
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        <Button type="button" variant="outline" onClick={addItem}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Item
                        </Button>

                        <div className="mt-4 text-right font-bold text-lg">
                            Grand Total: ₱{grandTotal.toFixed(2)}
                        </div>
                    </FieldGroup>

                    <Button className="mt-5" disabled={processing || hasStockError}>
                        Create Order
                    </Button>
                </form>
            </div>
        </AppLayout>
    );
}