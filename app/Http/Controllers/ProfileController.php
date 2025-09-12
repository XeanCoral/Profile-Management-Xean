<?php

namespace App\Http\Controllers;

use App\Models\Profile;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        try {
            return response()->json(Profile::all(), 200);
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
        $validated = $request->validate([
            'fname' => 'required|string|max:255',
            'lname' => 'required|string|max:255',
            'email' => 'required|email|unique:profiles,email',
            'phone' => 'required|string|max:20',
            'address' => 'required|string|max:500',
            'city' => 'required|string|max:100',
            'state' => 'required|string|max:100',
            'zipCode' => 'required|string|max:20',
            'country' => 'required|string|max:100',
        ]);

        // Additional check for duplicate profiles based on name and email
        $existing = Profile::where('email', $validated['email'])
                          ->orWhere(function($query) use ($validated) {
                              $query->where('fname', $validated['fname'])
                                    ->where('lname', $validated['lname'])
                                    ->where('phone', $validated['phone']);
                          })
                          ->first();
        
        if ($existing) {
            return response()->json(['error' => 'Profile with this email or name/phone combination already exists'], 409);
        }

        // Map zipCode to zip_code for database
        if (isset($validated['zipCode'])) {
            $validated['zip_code'] = $validated['zipCode'];
            unset($validated['zipCode']);
        }

        $profile = Profile::create($validated);

        return response()->json($profile, 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Profile  $profile
     * @return \Illuminate\Http\Response
     */
    public function show(Profile $profile)
    {
        try {
            return response()->json($profile, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 404);
        }
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Profile  $profile
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Profile $profile)
    {
        try {
            $validated = $request->validate([
                'fname' => 'sometimes|required|string|max:255',
                'lname' => 'sometimes|required|string|max:255',
                'email' => 'sometimes|required|email|max:255',
                'phone' => 'sometimes|required|string|max:20',
                'address' => 'sometimes|required|string|max:255',
                'city' => 'sometimes|required|string|max:255',
                'state' => 'sometimes|required|string|max:255',
                'zipCode' => 'sometimes|required|string|max:20',
                'country' => 'sometimes|required|string|max:255',
            ]);

            // Map zipCode to zip_code for database
            if (isset($validated['zipCode'])) {
                $validated['zip_code'] = $validated['zipCode'];
                unset($validated['zipCode']);
            }

            $profile->update($validated);
            return response()->json($profile, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Profile  $profile
     * @return \Illuminate\Http\Response
     */
    public function destroy(Profile $profile)
    {
        try {
            $profile->delete();
            return response()->json(['message' => 'Profile deleted successfully'], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}