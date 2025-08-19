<?php

namespace App\Packages\Pigeon;

use Illuminate\Support\Facades\Http;

class FirebaseDynamicLink
{
    protected $api_key;

    public function __construct()
    {
        $this->api_key = env('PIGEON_WEB_API_KEY');
    }

    public function getUrl($url = 'https://doctormeet.innovaweb.cl/')
    {
        $data = [
            'dynamicLinkInfo' => [
                'domainUriPrefix' => 'https://drmeet.page.link',
                'link' => $url,
                'androidInfo' => [
                    'androidPackageName' => 'com.rndoctormeet',
                    'androidFallbackLink' => 'https://innovaweb.cl/',
                ],
                'iosInfo' => [
                    'iosBundleId' => 'cl.drmeet.inw',
                    'iosFallbackLink' => 'https://innovaweb.cl/'
                ],
                'navigationInfo' => [
                    'enableForcedRedirect' => true
                ]
            ],
        ];
        return Http::post("https://firebasedynamiclinks.googleapis.com/v1/shortLinks?key={$this->api_key}", $data);
    }
}
