<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 100 Products
        Product::factory(100)->create();

        // 100 Orders
        Order::factory(100)->create();

        // 1000 Order Items distributed across the 100 orders
        OrderItem::factory(1000)->create();

        // Update each order's total_amount based on its items
        Order::all()->each(function ($order) {
            $order->update([
                'total_amount' => $order->items()->sum('subtotal'),
            ]);
        });
    }
}