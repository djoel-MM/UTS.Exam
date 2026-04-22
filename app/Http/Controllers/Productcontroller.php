<?php

namespace App\Http\Controllers;

use App\Models\ProductClass;
use App\Models\User;
use Illuminate\Http\Request;

class Productcontroller extends Controller
{
    public function homepage()
    {

         $products = ProductClass::all();

        return view('homepage', compact( 'products'));
    }

    public function course()
    {
        $products = ProductClass::all();
        $user = User::find(auth()->id());

        return view('course', compact( 'products', 'user'));
    }
}
