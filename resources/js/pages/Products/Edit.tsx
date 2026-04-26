import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import productRoutes from '@/routes/products';
import { Button } from '@/components/ui/button';
import { PlusCircle} from 'lucide-react';
import { Value } from '@radix-ui/react-select';
import { FieldDescription, FieldGroup, FieldLabel, FieldLegend } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CircleAlert } from 'lucide-react';



interface Product{
    id:number;
    name:string;
    price:number;
    description:string;
}

interface Props{
        products: Product;

}


export default function Edit({products}: Props) {


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: productRoutes.index().url,
    },
    {
        title: 'Update product',
        href: productRoutes.edit(products.id).url,
    },
];

const {data, setData, put, processing, errors}= useForm({
    name: products.name,
    price: products.price,
    description: products.description,

});
   
const handleUpdate =(e: React.FormEvent) =>{
        e.preventDefault();
        put(productRoutes.update(products.id).url);
};
    

return (
    <AppLayout breadcrumbs={breadcrumbs}>
        <Head title= "Products"/>        
           <Head title='Create a new product'/>
           

           <div className='w-full max-w-md'>
            <form onSubmit={handleUpdate} className='m-8'>
                {Object.keys(errors).length > 0 && (
                <Alert
                className="mb-5"
                max-w-md
                border-amber200
                bg-amber-50
                text-amber-900
                dark:border-amber-900
                dark:bg-amber-950
                dark:text-amber-50
                
                >
                    <CircleAlert />
                    <AlertTitle>Errors!</AlertTitle>
                    <AlertDescription>
                        {Object.entries(errors).map(
                                ([key, message])=> (
                                    <li key={key}>{message as string}</li>
                                ),

                        )}
                    </AlertDescription>
                </Alert>
                
                
                )}

                <FieldLegend>Create a new product</FieldLegend>
                <FieldDescription>
                    Add product details below
                </FieldDescription>
                <FieldGroup className="mt-8">
                    <div>
                        <FieldLabel className="mb-3" htmlFor="product-name">
                            Product Name
                        </FieldLabel>
                        <Input
                        id="product-name"
                        placeholder="Enter Product Name"
                        value={data.name}
                        onChange={(e) =>
                                setData('name', e.target.value)
                             }
                        />
                    </div>
                    <div>
                        <FieldLabel className="mb-3"
                        htmlFor="product-price"
                        > 
                        Product Price
                        </FieldLabel>
                        <InputGroup>
                        <InputGroupInput 
                        id="product-price"
                        placeholder="0.00"
                        value={data.price}
                        type="number"
                        onChange={(e) => setData('price', Number(e.target.value))

                        } 
                        />
                        <InputGroupAddon>P</InputGroupAddon>
                        </InputGroup>
                    </div>
                    <div>
                        <FieldLabel className="mb-3" htmlFor='product-desc'>
                            Description
                        </FieldLabel>
                        <Textarea  id="product-desc"
                        placeholder="Enter Description"
                        value={data.description}
                        onChange={(e)=> 
                            setData('description', e.target.value)
                            }
                            />
                    

                        
                    </div>
                </FieldGroup>
                <Button className='mt-5'>Update Product</Button>

                </form>
                </div>
    </AppLayout>
)
}