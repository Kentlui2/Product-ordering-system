<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class OrderFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => null,
            'total_amount' => 0,
            'status' => fake()->randomElement(['pending', 'completed', 'cancelled']),
        ];
    }
}