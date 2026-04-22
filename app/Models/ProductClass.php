<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductClass extends Model
{
    protected $fillable = [
        'name',
        'description',
    ];

   

    public function products()
    {
        return $this->hasMany(ProductClass::class);
    }
}
