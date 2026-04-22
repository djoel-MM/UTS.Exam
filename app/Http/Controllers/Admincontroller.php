<?php

namespace App\Http\Controllers;

use App\Models\ProductClass;
use Illuminate\Http\Request;

class Admincontroller extends Controller
{
    public function Admindashboard()
    {
        $products = ProductClass::all();
        return view('AdminDashboard', compact('products'));
    }
    
     public function AdminaddProduct()
    {
        return view('AddProduct');
    }

    public function addProduct(Request $request)
    {
        // Validate and process the form data
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        // Create the product
        ProductClass::create($validated);

        return redirect()->route('Admindashboard')->with('success', 'Product added successfully.');
    }

    public function AdmineditProduct($id)
    {
        $product = ProductClass::findOrFail($id);

        return view('EditProduct', compact('product'));
    }

    public function editProduct(Request $request, $id)
    {
        $product = ProductClass::findOrFail($id);

        // Validate and process the form data
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        // Update the product
        $product->update($validated);

        return redirect()->route('Admindashboard')->with('success', 'Product updated successfully.');
    }

    public function deleteProduct($id)
    {
        $product = ProductClass::findOrFail($id);
        $product->delete();

        return redirect()->route('Admindashboard')->with('success', 'Product deleted successfully.');
    }

    public function adminLogout(Request $request)
    {
        auth()->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }
}
