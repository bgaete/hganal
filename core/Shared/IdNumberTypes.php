<?php

namespace Core\Shared;

abstract class IdNumberTypes
{
    const RUT = 'RUT';
    const PASSPORT = 'PASSPORT';
    const DNI = 'DNI';
    const OTHERS = 'OTHERS';

    public static function GET(string $type): string
    {
        switch ($type) {
            case 'RUT': return self::RUT;
            case 'PASSPORT': return self::PASSPORT;
            case 'DNI': return self::DNI;
            case 'OTHERS': return self::OTHERS;
            default:
                return 'RUT';
        }
    }
}
