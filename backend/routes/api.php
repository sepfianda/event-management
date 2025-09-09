<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/ping', function () {
    return response()->json([
        'message' => 'pong from backend',
    ]);
});

// contoh tambahan jika ingin test request dengan parameter
Route::get('/hello/{name}', function ($name) {
    return response()->json([
        'message' => "Hello, {$name}!",
    ]);
});

// contoh kalau mau test POST
Route::post('/echo', function (Request $request) {
    return response()->json([
        'you_sent' => $request->all(),
    ]);
});
