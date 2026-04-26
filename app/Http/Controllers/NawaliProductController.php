<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use Inertia\Inertia;
use Illuminate\Http\RedirectResponse;
class NawaliProductController extends Controller
{
    public function index()
    {
        

        $products = Product::orderBy('id', 'desc')->get();
        return Inertia::render('Products/Index', [
            'products'=>$products,
        ]);
    }
    public function create()
    {
        return Inertia::render('Products/Create');
    }
    public function store(Request $request){
        $validated = $request -> validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'description'=> 'nullable|string',

        ]);
        Product::create($validated);
        return redirect()
        ->route('products.index')
        ->with(key: 'message', value: 'Product created successfully');
    }

    public function edit(Product $product)
    {
            return Inertia::render('Products/Edit', [
                'products'=>$product,

            ]);

    }

    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'description'=> 'nullable|string',



        ]);

        $product->update([
            'name'=> $request->input('name'),
            'price'=> $request->input('price'),
            'description'=>$request->input('description'),
        ]);

        return redirect()
        ->route('products.index')
        ->with(key: 'message', value: 'Product updated successfully');

    }
        public function destroy(Product $product): RedirectResponse
        {
            $product->delete();
            return redirect()
            ->route('products.index')
            ->with('message',  'Product deleted successfully');
        }
}
