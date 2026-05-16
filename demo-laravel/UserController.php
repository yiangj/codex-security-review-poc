<?php

declare(strict_types=1);

// INTENTIONALLY VULNERABLE FOR POC ONLY
// This file demonstrates Laravel-style insecure patterns for review training.
// Do not use this controller in production applications.

namespace DemoLaravel;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

final class UserController
{
    public function update(Request $request, int $id)
    {
        // INTENTIONALLY VULNERABLE FOR POC ONLY: request()->all() can enable mass assignment.
        $userInput = $request->all();

        // INTENTIONALLY VULNERABLE FOR POC ONLY: raw string interpolation can enable SQL injection.
        $existingUser = DB::select("SELECT * FROM users WHERE id = $id");

        // INTENTIONALLY VULNERABLE FOR POC ONLY: full request logging may expose secrets.
        Log::info('Updating user from raw request payload', [
            'user_id' => $id,
            'payload' => $userInput,
            'existing_user' => $existingUser,
        ]);

        // This is intentionally simplified demo code, not a production model update.
        return [
            'status' => 'updated',
            'user_id' => $id,
            'applied_fields' => array_keys($userInput),
        ];
    }
}
