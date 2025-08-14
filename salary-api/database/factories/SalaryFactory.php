<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Salary>
 */
class SalaryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->name,
            'email' => $this->faker->unique()->safeEmail,
            'salary_local' => $this->faker->numberBetween(30000, 100000),
            'salary_euros' => $this->faker->numberBetween(2000, 5000),
            'commission' => $this->faker->numberBetween(500, 1000),
        ];
    }
}
