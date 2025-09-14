<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProfileController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('/register', [ProfileController::class, 'store']);
Route::get('/profiles', [ProfileController::class, 'index']);
Route::get('/profiles/{profile}', [ProfileController::class, 'show']);
Route::put('/profiles/{profile}', [ProfileController::class, 'update']);
Route::delete('/profiles/{profile}', [ProfileController::class, 'destroy']);

// Dashboard routes
Route::get('/dashboards', [\App\Http\Controllers\DashboardController::class, 'index']);
Route::post('/dashboards', [\App\Http\Controllers\DashboardController::class, 'store']);
Route::get('/dashboards/{dashboard}', [\App\Http\Controllers\DashboardController::class, 'show']);
Route::put('/dashboards/{dashboard}', [\App\Http\Controllers\DashboardController::class, 'update']);
Route::delete('/dashboards/{dashboard}', [\App\Http\Controllers\DashboardController::class, 'destroy']);

// Profile Table routes
Route::get('/profile-tables', [\App\Http\Controllers\ProfileTableController::class, 'index']);
Route::post('/profile-tables', [\App\Http\Controllers\ProfileTableController::class, 'store']);
Route::get('/profile-tables/{profileTable}', [\App\Http\Controllers\ProfileTableController::class, 'show']);
Route::put('/profile-tables/{profileTable}', [\App\Http\Controllers\ProfileTableController::class, 'update']);
Route::delete('/profile-tables/{profileTable}', [\App\Http\Controllers\ProfileTableController::class, 'destroy']);

Route::middleware('auth:api')->group(function () {
    
});
