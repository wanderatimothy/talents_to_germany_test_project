<?php

namespace App\Http\Controllers;

use App\Models\Salary;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SalaryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Salary::query()->paginate(20), 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'salary_local' => 'required|numeric',
            'salary_euros' => 'nullable|numeric',
            'currency' => 'nullable|max:3',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $salary = Salary::updateOrCreate(
            ['email' => $request->email],
            [
                'name' => $request->name,
                'salary_local' => $request->salary_local,
                'currency' => $request->currency,
            ]
        );

        return response()->json($salary, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $salary = Salary::findOrFail($id);
        return response()->json($salary, 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Salary $salary)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|max:255',
            'salary_local' => 'sometimes|required|numeric',
            'salary_euros' => 'sometimes|required|numeric',
            'commission' => 'sometimes|required|numeric',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $salary->update($request->all());

        return response()->json($salary, 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $salary = Salary::findOrFail($id);
        $salary->delete();

        return response()->json(['message' => 'Salary deleted successfully'], 200);
    }
}
