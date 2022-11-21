<!DOCTYPE html>
<html lang="en">
<head>
    <base href="followof" />
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <!-- Favicon -->
    <link rel="shortcut icon" href="{{ asset('images/logo/favicon.png') }}">

    <title>FollowOF</title>
</head>
<body>
<link rel="stylesheet" href="{{ asset('public'.mix('css/app.css')) }}">

<noscript>
    <strong>We're sorry but Follow doesn't work properly without JavaScript enabled. Please enable it to continue.</strong>
</noscript>

<div id="app"></div>

<script src="{{ asset('public'.mix('js/app.js')) }}"></script>
</body>
</html>
