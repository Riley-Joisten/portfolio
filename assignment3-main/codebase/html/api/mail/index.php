<?php
require  __DIR__ . '/../../../autoload.php';

use Application\Mail;
use Application\Database;
use Application\Page;
use Application\Verifier;

$page = new Page();
$verifier = new Verifier();
$authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
$verifier->decode($authHeader);

if (empty($verifier->userId)) {
    http_response_code(401);
    header('Content-Type: application/json');
    echo json_encode(array("error" => "Unauthorized"));
    exit;
}

try {
    $database = new Database('prod');
    $mail = new Mail($database->getDb());
} catch (\Throwable $e) {
    error_log('Mail API database error: ' . $e->getMessage());
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(array("error" => "Mail backend unavailable"));
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    if (is_array($data) && array_key_exists('name', $data) && array_key_exists('message', $data)) {
        $id = $mail->createMail($verifier->userId, $data['name'], $data['message']);
        $page->item(array("id" => $id));
    } else {
        $page->badRequest();
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $page->item($mail->listMail($verifier->userId));
} else {
    $page->badRequest();
}
