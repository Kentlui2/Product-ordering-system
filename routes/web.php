<?php

use App\Http\Controllers\NawaliProductController;
use App\Http\Controllers\NawaliOrderController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

Route::get('/', function () {
    if (Auth::check()) {
        return redirect()->route('dashboard');
    }
    return redirect()->route('login');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');
    Route::resource('products', NawaliProductController::class);
    Route::resource('orders', NawaliOrderController::class);
    Route::get('/orders/{order}/invoice', [NawaliOrderController::class, 'downloadInvoice'])->name('orders.invoice');
});
require __DIR__ . '/settings.php';
