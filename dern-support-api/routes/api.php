<?php
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ContactMessageController;
use App\Http\Controllers\RepairRequestController;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Laravel\Sanctum\HasApiTokens;
use App\Http\Controllers\CustomerDashboardController;




Route::post('/register', function (Request $request) {
    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:users',
        'password' => 'required|string|min:6',
    ]);

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'role' => 'user', // 👈 كل المستخدمين العاديين يكونوا user
    ]);

    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'token' => $token,
        'user' => $user
    ]);
});

Route::post('/login', function (Request $request) {
    $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    $user = \App\Models\User::where('email', $request->email)->first();

    if (!$user || !Hash::check($request->password, $user->password)) {
        return response()->json(['message' => 'Invalid credentials'], 401);
    }

    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'token' => $token,
        'user' => $user
    ]);
});



Route::middleware('auth:sanctum')->group(function () {
    Route::get('/repair-requests', [RepairRequestController::class, 'index']);
    Route::post('/repair-requests', [RepairRequestController::class, 'store']);
    Route::get('/repair-requests/{id}', [RepairRequestController::class, 'show']);
    Route::put('/repair-requests/{id}', [RepairRequestController::class, 'update']);
});


Route::post('/contact', [\App\Http\Controllers\ContactMessageController::class, 'store']);
Route::middleware('auth:sanctum')->get('/admin/messages', [ContactMessageController::class, 'index']);


Route::middleware('auth:sanctum')->group(function () {
    Route::get('/customer/dashboard', [CustomerDashboardController::class, 'index']);
    Route::put('/customer/repair-requests/{id}', [CustomerDashboardController::class, 'updateRequest']);
});

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});


?>