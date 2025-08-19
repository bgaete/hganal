<?php


namespace App\Http\Controllers\Api;


abstract class ApiHelper
{
    public static function handleShowError($exception)
    {
        return (env('APP_ENV') != 'production') ? $exception->getMessage() : 'Ha ocurrido un error, comuníquese con un administrador.';
    }
}
