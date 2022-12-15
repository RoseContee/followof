<!DOCTYPE html>
<html lang="en">
<head>
    <base href="{{ trim(parse_url(url('/'), PHP_URL_PATH), '/') }}" />
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1.0">
    <title>FollowOF</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <!-- Favicon -->
    <link rel="shortcut icon" href="{{ asset('public/favicon.png') }}">
    <link rel="stylesheet" href="{{ asset('public'.mix('css/app.css')) }}?t={{ time() }}">
    <script src='https://kit.fontawesome.com/a076d05399.js' crossorigin='anonymous'></script>
</head>
<body>

<noscript>
    <strong>We're sorry but Follow doesn't work properly without JavaScript enabled. Please enable it to continue.</strong>
</noscript>

<div id="app"></div>

<script src="{{ asset('public'.mix('js/app.js')) }}?t={{ time() }}"></script>
</body>
</html>
