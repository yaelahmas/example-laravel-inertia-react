<?php

use App\Http\Controllers\MahasiswaController;
use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     return view('welcome');
// });

Route::inertia('/', 'Home');
// Route::inertia('/mahasiswa', 'Mahasiswa');

Route::resource('mahasiswa', MahasiswaController::class);
