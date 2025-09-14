<?php

namespace App\Http\Controllers;

use App\Models\ProfileTable;
use Illuminate\Http\Request;

class ProfileTableController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        try {
            return response()->json(ProfileTable::all(), 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'description' => 'nullable|string',
                'table_type' => 'required|string|in:general,conference,dining,meeting,study,work',
                'status' => 'sometimes|string|in:active,inactive,maintenance',
                'capacity' => 'required|integer|min:1|max:50',
                'location' => 'nullable|string|max:255',
                'metadata' => 'nullable|array',
            ]);

            // Check for existing table with same name and location to prevent duplicates
            $existing = ProfileTable::where('name', $validated['name'])
                                   ->where('location', $validated['location'] ?? '')
                                   ->first();
            
            if ($existing) {
                return response()->json(['error' => 'Table with this name and location already exists'], 409);
            }

            $profileTable = ProfileTable::create($validated);
            return response()->json($profileTable, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\ProfileTable  $profileTable
     * @return \Illuminate\Http\Response
     */
    public function show(ProfileTable $profileTable)
    {
        try {
            return response()->json($profileTable, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 404);
        }
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\ProfileTable  $profileTable
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, ProfileTable $profileTable)
    {
        try {
            $validated = $request->validate([
                'name' => 'sometimes|required|string|max:255',
                'description' => 'sometimes|nullable|string',
                'table_type' => 'sometimes|required|string|in:general,conference,dining,meeting,study,work',
                'status' => 'sometimes|string|in:active,inactive,maintenance',
                'capacity' => 'sometimes|required|integer|min:1|max:50',
                'location' => 'sometimes|nullable|string|max:255',
                'metadata' => 'sometimes|nullable|array',
            ]);

            $profileTable->update($validated);
            return response()->json($profileTable, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\ProfileTable  $profileTable
     * @return \Illuminate\Http\Response
     */
    public function destroy(ProfileTable $profileTable)
    {
        try {
            $profileTable->delete();
            return response()->json(['message' => 'Profile table deleted successfully'], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
