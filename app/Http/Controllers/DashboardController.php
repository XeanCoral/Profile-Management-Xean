<?php

namespace App\Http\Controllers;

use App\Models\Dashboard;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        try {
            return response()->json(Dashboard::all(), 200);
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
                'title' => 'required|string|max:255',
                'description' => 'nullable|string',
                'category' => 'required|string|max:255',
                'status' => 'sometimes|string|in:active,inactive,pending',
                'priority' => 'sometimes|integer|min:1|max:10',
                'grade_level' => 'nullable|string|max:255',
                'subject' => 'nullable|string|max:255',
                'school_year' => 'nullable|string|max:255',
                'data' => 'nullable|array',
            ]);

            // Check for existing dashboard with same title and category to prevent duplicates
            $existing = Dashboard::where('title', $validated['title'])
                                ->where('category', $validated['category'])
                                ->first();
            
            if ($existing) {
                return response()->json(['error' => 'Dashboard with this title and category already exists'], 409);
            }

            $dashboard = Dashboard::create($validated);
            return response()->json($dashboard, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Dashboard  $dashboard
     * @return \Illuminate\Http\Response
     */
    public function show(Dashboard $dashboard)
    {
        try {
            return response()->json($dashboard, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 404);
        }
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Dashboard  $dashboard
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Dashboard $dashboard)
    {
        try {
            $validated = $request->validate([
                'title' => 'sometimes|required|string|max:255',
                'description' => 'sometimes|nullable|string',
                'category' => 'sometimes|required|string|max:255',
                'status' => 'sometimes|string|in:active,inactive,pending',
                'priority' => 'sometimes|integer|min:1|max:10',
                'grade_level' => 'sometimes|nullable|string|max:255',
                'subject' => 'sometimes|nullable|string|max:255',
                'school_year' => 'sometimes|nullable|string|max:255',
                'data' => 'sometimes|nullable|array',
            ]);

            $dashboard->update($validated);
            return response()->json($dashboard, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Dashboard  $dashboard
     * @return \Illuminate\Http\Response
     */
    public function destroy(Dashboard $dashboard)
    {
        try {
            $dashboard->delete();
            return response()->json(['message' => 'Dashboard deleted successfully'], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
