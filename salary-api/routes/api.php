<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\SalaryController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;

Route::post('/login', [AuthController::class, 'login']);

Route::post('/salaries', [SalaryController::class, 'store'])
    ->name('salaries.store');
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', function (Request $request) {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out successfully']);
    });
    Route::apiResource('salaries', SalaryController::class)->except(['store']);
    Route::apiResource('users', UserController::class);
    Route::put('/profile', [UserController::class, 'updateProfile']);
    Route::post('/reset-password', [UserController::class, 'resetPassword']);
});