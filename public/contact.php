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

function enforceRateLimit(string $ip): void
{
    $path = sys_get_temp_dir() . '/jankucera-contact-' . hash('sha256', __DIR__) . '.json';
    $previousUmask = umask(0077);
    $file = @fopen($path, 'c+');
    umask($previousUmask);

    if ($file === false || !flock($file, LOCK_EX)) {
        if ($file !== false) {
            fclose($file);
        }
        respond(503, 'Formulár teraz neprijíma správy. Skúste to, prosím, neskôr.');
    }

    $contents = stream_get_contents($file);
    if ($contents === false) {
        flock($file, LOCK_UN);
        fclose($file);
        respond(503, 'Formulár teraz neprijíma správy. Skúste to, prosím, neskôr.');
    }

    $limits = $contents === '' ? [] : json_decode($contents, true);

    if (!is_array($limits)) {
        flock($file, LOCK_UN);
        fclose($file);
        respond(503, 'Formulár teraz neprijíma správy. Skúste to, prosím, neskôr.');
    }

    $now = time();
    $windowStart = $now - 900;

    foreach ($limits as $key => $timestamps) {
        if (!is_array($timestamps)) {
            flock($file, LOCK_UN);
            fclose($file);
            respond(503, 'Formulár teraz neprijíma správy. Skúste to, prosím, neskôr.');
        }

        $recent = array_values(array_filter(
            $timestamps,
            static fn ($timestamp): bool => is_int($timestamp) && $timestamp > $windowStart
        ));

        if ($recent === []) {
            unset($limits[$key]);
        } else {
            $limits[$key] = $recent;
        }
    }

    $ipKey = hash('sha256', $ip);
    $submissions = $limits[$ipKey] ?? [];

    if (count($submissions) >= 3) {
        flock($file, LOCK_UN);
        fclose($file);
        respond(429, 'Dosiahli ste limit správ. Skúste to, prosím, o 15 minút.');
    }

    $limits[$ipKey][] = $now;
    $encoded = json_encode($limits);
    rewind($file);

    if (
        $encoded === false
        || !ftruncate($file, 0)
        || fwrite($file, $encoded) !== strlen($encoded)
        || !fflush($file)
    ) {
        flock($file, LOCK_UN);
        fclose($file);
        respond(503, 'Formulár teraz neprijíma správy. Skúste to, prosím, neskôr.');
    }

    flock($file, LOCK_UN);
    fclose($file);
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

$ip = $_SERVER['REMOTE_ADDR'] ?? '';
if (filter_var($ip, FILTER_VALIDATE_IP) === false) {
    respond(503, 'Formulár teraz neprijíma správy. Skúste to, prosím, neskôr.');
}

enforceRateLimit($ip);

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
