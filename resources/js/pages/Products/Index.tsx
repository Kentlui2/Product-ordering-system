import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import productRoutes from '@/routes/products';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, Trash2Icon} from 'lucide-react';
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
        title: 'Products',
        href: productRoutes.index().url,
    },
];

interface Product{
    id: number;
    name: string;
    price: number;
    description: string;
}

interface PageProps{
    products: Product[];
    [key:string]: any;
    flash?: {message?: string; error?: string};
}

export default function Index() {
    const {products, flash} = usePage<PageProps>().props;
        console.log(products);

        const[isDeletedDialogOpen, setIsDeletedDialogOpen]= useState(false);
        const[selectedProduct, setSelectedProduct]= useState<Product | null> (
            null,
        );
        
        const {processing, delete: destroy} = useForm();

        const handleDeleteClick = (product: Product)=> {
            setSelectedProduct(product);
            setIsDeletedDialogOpen(true);
        }
        useEffect(() => {
            if(flash?.message) toast.success(flash.message);
            if(flash?.error) toast.error(flash.error);


        }, [flash]);

        const confirmDelete = ()=>{
            if(!selectedProduct) return;

            destroy(productRoutes.destroy(selectedProduct.id).url,{
                preserveScroll: true,
                onSuccess: () => setIsDeletedDialogOpen(false),
                onError: () => toast.error('Failed to delete the product'),

            });

        };
    if(!products || products.length === 0){
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="p-6 text-center">
            <p className="mb-4 text-muted-foreground">
                No products yet
            </p>
            <Link href={productRoutes.create().url}>
            <Button>Create Product</Button>
            </Link>
            </div>
            
        </AppLayout>
    );
}
return (
    <AppLayout breadcrumbs={breadcrumbs}>
        <Head title= "Products"/>        
            <div className='p-6'>
                <div className='mb-4 flex items-center justify-between'>
                    <h1 className='text-2xl font-bold'>Products</h1>
                    <Link href={productRoutes.create().url}>
                    <Button size="lg">
                        <PlusCircle className="mr-2 h-4 w-4"/>
                        Add New Product
                    </Button>
                    </Link>
                </div>
                <div className='rounded-md border'>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead className="text-right">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">
                                        {product.name}
                                    </TableCell>
                                    <TableCell>{product.description}</TableCell>
                                    <TableCell>{product.price}</TableCell>
                                    <TableCell className='text-right'>
                                        <div className='flex justify-end gap-2'>
                                            <Link
                                             href={
                                                productRoutes.edit(
                                                    product.id,
                                                ).url

                                             }
                                            > 
                                             <Button  
                                             size='sm'
                                             variant="outline"
                                             >
                                                <Edit className='h-4 w-4'/>


                                             </Button>
                                            </Link>
                                               <Button  
                                             size='sm'
                                             variant="destructive"
                                             onClick={() =>
                                                handleDeleteClick(product)
                                             }
                                             disabled={processing}
                                             >
                                                <Edit className='h-4 w-4'/>


                                             </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                                ))}  
                            </TableBody>
                        </Table>

                </div>
                <AlertDialog 
                open={isDeletedDialogOpen} 
                onOpenChange={setIsDeletedDialogOpen}
                
                >
      <AlertDialogTrigger asChild>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete {selectedProduct?.name}</AlertDialogTitle>
          <AlertDialogDescription>
                                 This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={confirmDelete}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
            </div>       
            <Toaster/>    
    </AppLayout>
)
}