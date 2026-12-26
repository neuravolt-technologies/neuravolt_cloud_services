@php
    $pageDescriptions = [
        'service'  => 'Cold email with mailbox warmup, WhatsApp outreach and SMS follow-ups. See the services Reach offers for B2B sales teams.',
        'about'    => 'How Reach helps you authenticate your domain, warm up mailboxes and run multi-channel outreach from one inbox.',
        'blog'     => 'Practical articles on email, SMS and WhatsApp campaigns: deliverability, automation, analytics and security.',
        'pricing'  => 'Compare Reach plans for cold email, SMS and WhatsApp outreach, with the credits and features in each one.',
        'contact'  => 'Contact the Reach team by email, phone or the form with questions about services, pricing or partnerships.',
        'login'    => 'Sign in to your Reach account to manage campaigns, contacts and replies.',
        'register' => 'Create a Reach account and start sending cold email, SMS and WhatsApp campaigns.',
    ];
    $pageDescription = isset($blog) && is_object($blog) && !empty($blog->description)
        ? \Illuminate\Support\Str::limit(trim(preg_replace('/\s+/', ' ', html_entity_decode(strip_tags($blog->description)))), 155)
        : ($pageDescriptions[request()->path()] ?? site_settings('meta_description'));
    $pageTitle = site_settings('site_name') . (!empty($title) ? ' - ' . $title : '');
    $metaImage = showImage(config('setting.file_path.meta_image.path').'/'.site_settings('meta_image'),config('setting.file_path.meta_image.size'));
@endphp
<meta name="description" content="{{ $pageDescription }}">
<meta name="keywords" content="{{ implode(',', (array) json_decode(site_settings('meta_keywords', '[]'), true)) }}">
<link rel="canonical" href="{{ url()->current() }}">
<meta property="og:type" content="website">
<meta property="og:title" content="{{ $pageTitle }}">
<meta property="og:description" content="{{ $pageDescription }}">
<meta property="og:image" content="{{ $metaImage }}">
<meta property="og:url" content="{{ url()->current() }}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{{ $pageTitle }}">
<meta name="twitter:description" content="{{ $pageDescription }}">
<meta name="twitter:image" content="{{ $metaImage }}">
