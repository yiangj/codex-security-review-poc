<?php

declare(strict_types=1);

namespace DemoLaravel;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

final class SecureUserController
{
    public function update(Request $request, int $id)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:255'],
            'timezone' => ['nullable', 'string', 'max:64'],
        ]);

        $allowedFields = [
            'name' => $validated['name'],
            'email' => $validated['email'],
            'timezone' => $validated['timezone'] ?? 'UTC',
        ];

        $existingUser = DB::table('users')
            ->where('id', '=', $id)
            ->first(['id', 'email']);

        if ($existingUser === null) {
            return [
                'status' => 'not_found',
            ];
        }

        DB::table('users')
            ->where('id', '=', $id)
            ->update($allowedFields);

        Log::info('User profile updated', [
            'user_id' => $id,
            'updated_fields' => array_keys($allowedFields),
        ]);

        return [
            'status' => 'updated',
            'user_id' => $id,
        ];
    }
}

