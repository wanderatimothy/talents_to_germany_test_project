<?php

namespace Tests\Feature;

use App\Models\Salary;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class SalaryApiTest extends TestCase
{
    use RefreshDatabase, WithFaker;

    public function test_user_can_get_all_salaries()
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        Salary::factory()->count(15)->create();

        $response = $this->getJson('/api/salaries');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'data',
                'current_page',
                'last_page',
                'from',
                'to',
                'total',
            ])
            ->assertJsonCount(20, 'data');
    }

    public function test_user_can_create_salary()
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $salaryData = [
            'name' => $this->faker->name,
            'email' => $this->faker->unique()->safeEmail,
            'salary_local' => $this->faker->numberBetween(30000, 100000),
            'currency' => $this->faker->randomElement(['UGX', 'TSH', 'KSH', 'USD', 'RWF']),
        ];

        $response = $this->postJson('/api/salaries', $salaryData);

        $response->assertStatus(201)
            ->assertJsonFragment($salaryData);
    }

    public function test_user_can_update_salary()
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $salary = Salary::factory()->create();

        $updateData = [
            'salary_local' => $this->faker->numberBetween(30000, 100000),
            'salary_euros' => $this->faker->numberBetween(2000, 5000),
            'commission' => $this->faker->numberBetween(500, 1000),
            'currency' => $this->faker->randomElement(['UGX', 'TSH', 'KSH', 'USD', 'RWF']),
        ];

        $response = $this->putJson("/api/salaries/{$salary->id}", $updateData);

        $response->assertStatus(200)
            ->assertJsonFragment($updateData);
    }

    public function test_unauthenticated_user_cannot_access_salaries()
    {
        $response = $this->getJson('/api/salaries');

        $response->assertStatus(401);
    }
}
