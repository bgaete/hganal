<?php


namespace App\Enum;


abstract class Guard
{
    const ADMIN = 'admin';
    const SURGEON = 'surgeon';
    const ASSISTANT = 'assistant';

    public static function list(): array
    {
        return [
            self::ADMIN,
            self::SURGEON,
            self::ASSISTANT,
        ];
    }

    public static function userTypes(): array
    {
        return [
            self::ADMIN => 'Administrador',
            self::SURGEON => 'Cirujano',
            self::ASSISTANT => 'Asistente',
        ];
    }
}
