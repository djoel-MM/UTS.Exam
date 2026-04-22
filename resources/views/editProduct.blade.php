<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <title>Document</title>
</head>
<body>

<p>Edit Product</p>
<form class="block text-gray-800 font-semibold text-sm" action="{{ route('Admindashboard.editProduct.post', $product->id) }}" method="POST">
    @csrf
    @method('PUT')
    <div>
        <label for="name">Name:</label>

        <input   class="block w-56 rounded-md py-1.5 px-2 ring-1 ring-inset ring-gray-400 focus:text-gray-800" type="text" id="name" name="name" value="{{ $product->name }}" required>
    </div>
    <div>
        <label for="description">Description:</label>
        <textarea  class="block w-56 rounded-md py-1.5 px-2 ring-1 ring-inset ring-gray-400 focus:text-gray-800" id="description" name="description" required>{{ $product->description }}</textarea>
    </div>
    <button type="submit">Update Product</button>
</form>


</body>
</html>