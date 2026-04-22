<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <div>
        <h1>Add Product</h1>
        <form action="{{ route('Admindashboard.addProduct.post') }}" method="POST">
            @csrf
            <div>
                <label for="name">Product Name:</label>
                <input type="text" id="name" name="name" required>
            </div>
            <div>
                <label for="description">Description:</label>
                <textarea id="description" name="description" required></textarea>
            </div>
            <button type="submit">Add Product</button>
        </form>

        <a href="{{ route('Admindashboard') }}">Back to Dashboard</a>
    </div>
    
</body>
</html>