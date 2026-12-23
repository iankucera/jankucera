<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, string $message): never
{
    http_response_code($status);
    echo json_encode(['message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, 'Táto adresa prijíma iba odoslanie formulára.');
}

if (!empty($_POST['website'])) {
    respond(200, 'Ďakujem za správu. Ozvem sa vám e-mailom.');
}

$name = trim((string) ($_POST['name'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$subject = trim((string) ($_POST['subject'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));

if ($name === '' || strlen($name) > 200) {
    respond(400, 'Skontrolujte, prosím, zadané meno.');
}

if (strlen($email) > 254 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(400, 'Zadajte, prosím, platnú e-mailovú adresu.');
}

if (strlen($subject) > 200 || $message === '' || strlen($message) > 10000) {
    respond(400, 'Skontrolujte, prosím, predmet a dĺžku správy.');
}

$body = implode("\n", [
    'Nová správa z kontaktného formulára jankucera.sk',
    '',
    'Meno: ' . $name,
    'E-mail: ' . $email,
    'Predmet: ' . ($subject !== '' ? $subject : '(neuvedený)'),
    '',
    'Správa:',
    $message,
]);

$headers = [
    'From: jk@jankucera.sk',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

if (!mail('jk@jankucera.sk', 'Nova sprava z jankucera.sk', $body, implode("\r\n", $headers))) {
    respond(500, 'Správu sa teraz nepodarilo odoslať. Skúste to, prosím, neskôr.');
}

respond(200, 'Ďakujem za správu. Ozvem sa vám e-mailom.');
