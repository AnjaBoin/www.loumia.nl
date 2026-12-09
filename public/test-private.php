<?php
// Temporary test: can the script find the private folder? Delete after testing!
$privateDir = dirname(__DIR__) . '/private';

echo 'Looking in: ' . $privateDir . '<br>';
echo 'Folder exists: ' . (is_dir($privateDir) ? 'YES' : 'NO') . '<br>';
echo 'Config exists: ' . (file_exists($privateDir . '/contact-config.php') ? 'YES' : 'NO') . '<br>';
echo 'PHPMailer exists: ' . (file_exists($privateDir . '/PHPMailer/src/PHPMailer.php') ? 'YES' : 'NO') . '<br>';