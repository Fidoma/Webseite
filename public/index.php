<?php

declare(strict_types=1);

$requestPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$requestPath = rawurldecode($requestPath);
$segments = array_values(array_filter(explode('/', $requestPath), static fn (string $segment): bool => $segment !== ''));

$isSafePath = !str_contains($requestPath, "\0")
    && !array_filter($segments, static fn (string $segment): bool => $segment === '.' || $segment === '..');

$relativePath = implode('/', $segments);
$page = __DIR__ . ($relativePath === '' ? '' : '/' . $relativePath) . '/index.html';

header('Content-Type: text/html; charset=UTF-8');

if ($isSafePath && is_file($page)) {
    readfile($page);
    exit;
}

http_response_code(404);
readfile(__DIR__ . '/404.html');
