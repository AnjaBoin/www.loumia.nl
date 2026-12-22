<?php
// Easter egg server: hands out the code of an egg, and checks a boarding pass.
// The codes themselves are kept outside the website, in /private/egg-codes.php.
// The greetings are kept in /private/greetings/ (see settings.php there).
//
// GET  egg.php?egg=atari                       -> {"code": "..."}
// POST egg.php  {"codes": {...}, "passenger": "...", "lang": "de"}
//               -> {"results": {...}, "allCorrect": true, "greeting": "..." or null, "scene": "beach" or null}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

// Same folder structure as contact.php: /loumia/egg.php and /private/...
$codesFile = __DIR__ . '/../private/egg-codes.php';
$greetingsDir = __DIR__ . '/../private/greetings';

if (!is_file($codesFile)) {
    http_response_code(500);
    echo json_encode(['error' => 'Codes not available']);
    exit;
}

$codes = require $codesFile;

// Read a greetings file: "== name, name" starts a person, the lines below are the greeting.
// Returns a list of ['names' => [...], 'message' => '...'].
function readGreetings(string $file): array
{
    if (!is_file($file)) {
        return [];
    }

    $text = file_get_contents($file);
    $text = preg_replace('/^\xEF\xBB\xBF/', '', $text); // remove an invisible BOM at the start

    $entries = [];
    $current = null;

    foreach (preg_split('/\R/u', $text) as $line) {
        if (strncmp($line, '==', 2) === 0) {
            // A new person starts: save the previous one first
            if ($current !== null) {
                $entries[] = $current;
            }
            $names = array_map(
                fn ($name) => mb_strtolower(trim($name), 'UTF-8'),
                explode(',', substr($line, 2))
            );
            $current = ['names' => array_values(array_filter($names, fn ($name) => $name !== '')), 'lines' => []];
        } elseif ($current !== null && strncmp($line, '#', 1) !== 0) {
            $current['lines'][] = $line;
        }
    }
    if ($current !== null) {
        $entries[] = $current;
    }

    return array_map(
        fn ($entry) => ['names' => $entry['names'], 'message' => trim(implode("\n", $entry['lines']))],
        $entries
    );
}

// Personal greeting from the active theme, or null when the name is not in it
function findPersonalGreeting(string $passenger, string $file): ?string
{
    if ($passenger === '') {
        return null;
    }

    $name = mb_strtolower($passenger, 'UTF-8');
    foreach (readGreetings($file) as $entry) {
        foreach ($entry['names'] as $part) {
            if (mb_strpos($name, $part) !== false) {
                return $entry['message'];
            }
        }
    }

    return null;
}

// Standard greeting for everyone, in the language of the page, with the name filled in
function defaultGreeting(string $passenger, string $lang, string $file): ?string
{
    $fallbackNames = ['de' => 'Passagier', 'en' => 'passenger', 'nl' => 'passagier'];

    $messages = [];
    foreach (readGreetings($file) as $entry) {
        foreach ($entry['names'] as $language) {
            $messages[$language] = $entry['message'];
        }
    }

    $message = $messages[$lang] ?? $messages['de'] ?? null;
    if ($message === null) {
        return null;
    }

    $name = $passenger !== '' ? $passenger : ($fallbackNames[$lang] ?? 'Passagier');
    return str_replace('{name}', $name, $message);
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

    // Passenger name: trimmed, without control characters, at most 40 characters
    $passenger = trim(preg_replace('/[\x00-\x1F\x7F]/u', '', (string) ($input['passenger'] ?? '')));
    $passenger = mb_substr($passenger, 0, 40, 'UTF-8');

    $lang = in_array($input['lang'] ?? '', ['de', 'en', 'nl'], true) ? $input['lang'] : 'de';

    $greeting = null;
    $scene = null;

    // Greetings are only revealed when all three codes are correct
    if ($allCorrect) {
        $settingsFile = $greetingsDir . '/settings.php';
        $settings = is_file($settingsFile) ? require $settingsFile : [];
        $theme = preg_replace('/[^a-z0-9_-]/', '', strtolower((string) ($settings['theme'] ?? '')));

        // 1. Personal greeting from the active theme
        if ($theme !== '') {
            $greeting = findPersonalGreeting($passenger, $greetingsDir . '/' . $theme . '.txt');
            if ($greeting !== null) {
                $scene = (string) ($settings['scene'] ?? 'winter');
            }
        }

        // 2. Otherwise the standard greeting on the beach
        if ($greeting === null) {
            $greeting = defaultGreeting($passenger, $lang, $greetingsDir . '/default.txt');
            $scene = $greeting !== null ? 'beach' : null;
        }
    }

    echo json_encode([
        'results'    => $results,
        'allCorrect' => $allCorrect,
        'greeting'   => $greeting,
        'scene'      => $scene,
    ]);
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);
