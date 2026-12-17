<?php
// Easter egg server: hands out the code of an egg, and checks a boarding pass.
// The codes themselves are kept outside the website, in /private/egg-codes.php.
//
// GET  egg.php?egg=atari                      -> {"code": "..."}
// POST egg.php  {"codes": {"f12": "...", ...}, "passenger": "..."}
//               -> {"results": {"f12": true, ...}, "allCorrect": true, "greeting": "..." or null}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

// Same folder structure as contact.php: /loumia/egg.php and /private/egg-codes.php
$codesFile = __DIR__ . '/../private/egg-codes.php';

if (!is_file($codesFile)) {
    http_response_code(500);
    echo json_encode(['error' => 'Codes not available']);
    exit;
}

$codes = require $codesFile;

// Find a personal greeting for this passenger, or null when there is none
function findGreeting(string $passenger): ?string
{
    $greetingsFile = __DIR__ . '/../private/greetings.php';
    if ($passenger === '' || !is_file($greetingsFile)) {
        return null;
    }

    $greetings = require $greetingsFile;
    $name = mb_strtolower($passenger, 'UTF-8');

    foreach ($greetings as $greeting) {
        foreach ($greeting['names'] as $part) {
            if (mb_strpos($name, mb_strtolower($part, 'UTF-8')) !== false) {
                return $greeting['message'];
            }
        }
    }

    return null;
}

// Hand out the code of one egg
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $egg = $_GET['egg'] ?? '';

    if (!is_string($egg) || !array_key_exists($egg, $codes)) {
        http_response_code(404);
        echo json_encode(['error' => 'Unknown egg']);
        exit;
    }

    echo json_encode(['code' => $codes[$egg]]);
    exit;
}

// Check the codes on a boarding pass
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    $given = (is_array($input) && is_array($input['codes'] ?? null)) ? $input['codes'] : [];

    $results = [];
    foreach ($codes as $egg => $code) {
        $answer = strtoupper(trim((string) ($given[$egg] ?? '')));
        // hash_equals compares in constant time, a good habit when checking secrets
        $results[$egg] = hash_equals(strtoupper($code), $answer);
    }

    $allCorrect = !in_array(false, $results, true);

    // A personal greeting is only revealed when all three codes are correct
    $passenger = trim((string) ($input['passenger'] ?? ''));
    $greeting = $allCorrect ? findGreeting($passenger) : null;

    echo json_encode([
        'results'    => $results,
        'allCorrect' => $allCorrect,
        'greeting'   => $greeting,
    ]);
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);
