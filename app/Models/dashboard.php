<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Dashboard extends Model
{
    use HasFactory;

    // Laravel will assume the table name is 'dashboards'
    protected $table = 'dashboards';

    // Primary key (default is 'id')
    protected $primaryKey = 'id';

    // Mass assignable columns
    protected $fillable = [
        'title',
        'description',
        'category',
        'status',
        'priority',
        'grade_level',
        'subject',
        'school_year',
        'data',
    ];

    // If you want timestamps automatically handled (created_at, updated_at)
    public $timestamps = true;

    // Cast JSON data field
    protected $casts = [
        'data' => 'array',
    ];
}