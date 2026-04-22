<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <title>Document</title>
</head>
<body>
    
    
  


<div class="container mx-auto px-4 py-10">
    
    <h1 class="text-2xl font-bold mb-6 text-center">Daftar Produk</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">

        @foreach ($products as $product)  
        <div class="flex w-full max-w-xs flex-col rounded-xl bg-white text-gray-700 shadow-md hover:shadow-xl transition duration-300">
            
            <div class="h-40 rounded-t-xl bg-gradient-to-r from-blue-500 to-blue-600"></div>

            <div class="p-6">
                <h5 class="mb-2 text-lg font-semibold">
                    {{ $product->name }}
                </h5>
                <p class="text-sm text-gray-600">
                    {{ $product->description }}
                </p>
            </div>

            <div class="p-6 pt-0">
                <button class="w-full rounded-lg bg-blue-500 py-2 text-sm font-bold text-white hover:bg-blue-600 transition">
                    Read More
                </button>
            </div>

        </div>
        @endforeach

    </div>

</div>


</body>
</html>