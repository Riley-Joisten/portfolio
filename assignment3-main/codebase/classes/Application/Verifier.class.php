<?php
namespace Application;

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class Verifier
{
    public $userId;

    public function decode($jwt) 
    {
        if (!empty($jwt)) {
            $jwt = trim($jwt);
            $secret = getenv('JWT_SECRET') ?: 'YOUR_RANDOM_STRING_HERE';

            if (substr($jwt, 0, 7) === 'Bearer ') {
                $jwt = substr($jwt, 7);
            }

            try {
                $token = JWT::decode($jwt, new Key($secret, 'HS256'));
                $this->userId = $token->id;
            } catch (\Throwable $e) {
                // Handle invalid token
            }
        }
    }
}
