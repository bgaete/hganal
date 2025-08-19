<?php


namespace App\Http\Controllers\Api\V1;


use App\Enum\Guard;
use App\Http\Controllers\Controller;
use Core\Auth\Infrastructure\Persistence\Passport\LaravelPassportAuthRepository;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Willywes\ApiResponse\ApiResponse;


class AuthController extends Controller
{
    private $authRepository;

    public function __construct()
    {
        $this->authRepository = new LaravelPassportAuthRepository();
    }

    public function login(Request $request): JsonResponse
    {

        try {
            $rules = [
                'email' => 'required|email',
                'password' => 'required|string',
                'user_type' => 'required|string'
            ];

            $messages = [
                'email.required' => 'Debe ingresar un email es requerido',
                'password.required' => 'Debe ingresar una contraseña es requerido',
                'user_type.required' => 'El tipo de usuario es requerido'
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->passes()) {

                $auth = $this->authRepository->login(
                    $request->input('email'),
                    $request->input('password'),
                    $request->input('user_type')
                );

                if ($auth) {
                    return ApiResponse::Ok(['auth' => $auth], 'Acceso permitido.');
                }
                return ApiResponse::Forbidden(null, 'La combinación de email y contraseña es incorrecta.');
            } else {
                return ApiResponse::JsonFieldValidation($validator->errors());
            }
        } catch (Exception $ex) {
            return ApiResponse::InternalServerError(null, $ex->getMessage());
        }
    }

    public function userTypes(): JsonResponse
    {
        return ApiResponse::Ok(['user_types' => Guard::userTypes()]);
    }
}
