<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\ProfileTable;

class ProfileTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $tables = [
            [
                'name' => 'Conference Room A',
                'description' => 'Main conference room with projector and whiteboard',
                'table_type' => 'conference',
                'status' => 'active',
                'capacity' => 12,
                'location' => 'Building 1, Floor 2',
                'metadata' => json_encode(['equipment' => ['projector', 'whiteboard', 'video_conference']])
            ],
            [
                'name' => 'Study Table 1',
                'description' => 'Quiet study area for individual work',
                'table_type' => 'study',
                'status' => 'active',
                'capacity' => 4,
                'location' => 'Library, Ground Floor',
                'metadata' => json_encode(['features' => ['power_outlets', 'reading_lamps']])
            ],
            [
                'name' => 'Executive Dining Table',
                'description' => 'Premium dining table for executive meetings',
                'table_type' => 'dining',
                'status' => 'active',
                'capacity' => 8,
                'location' => 'Executive Floor, Room 301',
                'metadata' => json_encode(['amenities' => ['catering_service', 'premium_seating']])
            ],
            [
                'name' => 'Meeting Room B',
                'description' => 'Small meeting room for team discussions',
                'table_type' => 'meeting',
                'status' => 'active',
                'capacity' => 6,
                'location' => 'Building 2, Floor 1',
                'metadata' => json_encode(['equipment' => ['tv_screen', 'conference_phone']])
            ],
            [
                'name' => 'Work Station Alpha',
                'description' => 'Collaborative workspace with multiple monitors',
                'table_type' => 'work',
                'status' => 'active',
                'capacity' => 3,
                'location' => 'Open Office Area',
                'metadata' => json_encode(['tech' => ['dual_monitors', 'high_speed_internet']])
            ],
            [
                'name' => 'General Table 1',
                'description' => 'Multi-purpose table for various activities',
                'table_type' => 'general',
                'status' => 'active',
                'capacity' => 10,
                'location' => 'Community Hall',
                'metadata' => json_encode(['usage' => ['events', 'workshops', 'presentations']])
            ],
            [
                'name' => 'Conference Room C',
                'description' => 'Under maintenance - audio system repair',
                'table_type' => 'conference',
                'status' => 'maintenance',
                'capacity' => 15,
                'location' => 'Building 3, Floor 3',
                'metadata' => json_encode(['maintenance' => ['audio_system', 'carpet_cleaning']])
            ],
            [
                'name' => 'Study Pod 2',
                'description' => 'Private study booth for focused work',
                'table_type' => 'study',
                'status' => 'active',
                'capacity' => 2,
                'location' => 'Library, Floor 1',
                'metadata' => json_encode(['features' => ['soundproof', 'climate_control']])
            ]
        ];

        foreach ($tables as $table) {
            ProfileTable::create($table);
        }
    }
}
