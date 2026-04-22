<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <title>Document</title>
</head>
<body class="bg-background text-on-surface antialiased">

    
        

    <div class="container mx-auto p-4">
        <h1 class="text-2xl font-bold mb-4">Admin Dashboard</h1>
        <p>Welcome to the admin dashboard. Here you can manage products, view orders, and perform other administrative tasks.</p>
        <a href="{{ route('Admindashboard') }}" class="mt-4 inline-block bg-primary text-white px-4 py-2 rounded">Add Product</a>

       
    </div>
     
    <div>
       
    </div>

    <div>
        <div>
            <table class="min-w-full divide-y divide-slate-200">
                <thead>
                    <tr>
                        <th class="px-6 py-3 text-left text-sm font-medium text-slate-500">Name</th>
                        <th class="px-6 py-3 text-left text-sm font-medium text-slate-500">Description</th>
                        <th class="px-6 py-3 text-right text-sm font-medium text-slate-500">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                    @forelse ($products as $product)
                        <tr class="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                            <td class="px-6 py-4 text-sm font-medium text-slate-500">{{ $product->name }}</td>
                            <td class="px-6 py-4">
                                        <div class="flex flex-col">
                                            <span class="text-sm font-bold text-slate-900 dark:text-slate-100">{{ $product->description}}</span>
                                           
                                        </div>
                                    </td>
                                   
                                   
                                   
                                    
                                    
                                    <td class="px-6 py-4 text-right space-x-1">
                                        <a href="{{ route('Admindashboard.editProduct', $product->id) }}" class="p-1.5 hover:bg-primary/10 rounded-lg text-slate-400 hover:text-primary transition-colors inline-block">
                                            <span class="material-symbols-outlined">edit</span>
                                        </a>
                                        <form action="{{ route('Admindashboard.deleteProduct', $product->id) }}" method="POST" class="inline" onsubmit="return confirm('Yakin ingin menghapus produk ini?')">
                                            @csrf
                                            @method('DELETE')
                                            <button type="submit" class="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-slate-400 hover:text-red-500 transition-colors">
                                                <span class="material-symbols-outlined">delete</span>
                                            </button>
                                        </form>
                                    </td>
                                </tr>
                                @empty
                                <tr>
                                    <td colspan="8" class="px-6 py-10 text-center text-slate-500 dark:text-slate-400">
                                        <span class="material-symbols-outlined text-3xl">inventory_2</span>
                                        <p class="mt-4">No products found.</p>
                                    </td>
                                </tr>
                                @endforelse



                            </div>
    </div>
</body>
</html>