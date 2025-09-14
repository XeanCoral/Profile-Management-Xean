<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProfileTable extends Model
{
    use HasFactory;

    // Table name
    protected $table = 'profile_tables';

    // Primary key (default is 'id')
    protected $primaryKey = 'id';

    // Mass assignable columns
    protected $fillable = [
        'name',
        'description',
        'table_type',
        'status',
        'capacity',
        'location',
        'metadata',
    ];

    // If you want timestamps automatically handled (created_at, updated_at)
    public $timestamps = true;

    // Cast JSON metadata field
    protected $casts = [
        'metadata' => 'array',
    ];

    // Validation rules
    public static function validationRules()
    {
        return [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'table_type' => 'required|string|in:general,conference,dining,meeting,study,work',
            'status' => 'sometimes|string|in:active,inactive,maintenance',
            'capacity' => 'required|integer|min:1|max:50',
            'location' => 'nullable|string|max:255',
            'metadata' => 'nullable|array',
        ];
    }
}
