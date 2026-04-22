<?php


use App\Http\Controllers\Admincontroller;
use App\Http\Controllers\Productcontroller;
use App\Mail\account;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::inertia('/dashboard', 'dashboard')->name('dashboard');




 Route::get('homepage', [Productcontroller::class, 'homepage'])->name('homepage');

 Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('course', [Productcontroller::class, 'course'])->name('course');
});

require __DIR__.'/settings.php';

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/Admindashboard', [Admincontroller::class, 'Admindashboard'])->name('Admindashboard');

    Route::get('/Admindashboard/addProduct', [Admincontroller::class, 'AdminaddProduct'])->name('Admindashboard.addProduct');
    Route::post('/Admindashboard/addProduct', [Admincontroller::class, 'addProduct'])->name('Admindashboard.addProduct.post');

    Route::get ('/Admindashboard/editProduct/{id}', [Admincontroller::class, 'AdmineditProduct'])->name('Admindashboard.editProduct');
    Route::put('/Admindashboard/editProduct/{id}', [Admincontroller::class, 'editProduct'])->name('Admindashboard.editProduct.post');

Route::delete('/Admindashboard/deleteProduct/{id}', [Admincontroller::class, 'deleteProduct'])->name('Admindashboard.deleteProduct');

Route::delete('/adminlogout', [Admincontroller::class, 'adminLogout'])->name('Admindashboard.adminLogout');
});

