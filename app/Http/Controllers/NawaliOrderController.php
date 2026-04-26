<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NawaliOrderController extends Controller
{
    public function index()
    {
        $orders = Order::with(['user', 'items.product'])->latest()->get();
        return Inertia::render('Orders/Index', ['orders' => $orders]);
    }

    public function create()
    {
        $products = Product::all();
        return Inertia::render('Orders/Create', ['products' => $products]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        // Check stock first
        foreach ($request->items as $item) {
            $product = Product::findOrFail($item['product_id']);
            if ($product->stock < $item['quantity']) {
                return back()->withErrors([
                    'items' => "Not enough stock for {$product->name}. Available: {$product->stock}",
                ]);
            }
        }

        $total = 0;
        foreach ($request->items as $item) {
            $product = Product::findOrFail($item['product_id']);
            $total += $product->price * $item['quantity'];
        }

        $order = Order::create([
            'user_id' => auth()->check() ? auth()->id() : null,
            'total_amount' => $total,
            'status' => 'pending',
        ]);

        foreach ($request->items as $item) {
            $product = Product::findOrFail($item['product_id']);
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['product_id'],
                'quantity' => $item['quantity'],
                'price' => $product->price,
                'subtotal' => $product->price * $item['quantity'],
            ]);

            $product->decrement('stock', $item['quantity']);
        }

        return redirect()->route('orders.index')->with('message', 'Order created successfully!');
    }

    public function show(Order $order)
    {
        $order->load(['user', 'items.product']);
        return Inertia::render('Orders/Show', ['order' => $order]);
    }

    public function edit(Order $order)
    {
        $order->load('items.product');
        $products = Product::all();
        return Inertia::render('Orders/Edit', ['order' => $order, 'products' => $products]);
    }

    public function update(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|string|in:pending,processing,completed,cancelled',
        ]);

        if ($request->status === 'cancelled' && $order->status !== 'cancelled') {
            foreach ($order->items as $item) {
                $item->product->increment('stock', $item->quantity);
            }
        }

        $order->update(['status' => $request->status]);

        return redirect()->route('orders.index')->with('message', 'Order updated successfully!');
    }

    public function destroy(Order $order)
    {
        foreach ($order->items as $item) {
            $item->product->increment('stock', $item->quantity);
        }

        $order->delete();
        return redirect()->route('orders.index')->with('message', 'Order deleted successfully!');
    }

    public function downloadInvoice(Order $order)
    {
        $order->load(['user', 'items.product']);
        return response()->json($order);
    }
}