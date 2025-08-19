<?php

namespace App\Http\Controllers\Api\V1\Auth;


use App\Enum\Guard;
use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RequestChangePassword;
use App\Http\Requests\Auth\RequestSendTokenRecoveryPassword;
use App\Http\Requests\Auth\RequestSetNewPassword;
use Illuminate\Support\Facades\Hash;
use App\Models\Admin;
use App\Models\Assistant;
use App\Models\Surgeon;
use Core\Auth\Infrastructure\Persistence\Passport\LaravelPassportAuthRepository;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Src\Shared\Exceptions\HandleExceptionResponse;
use Willywes\ApiResponse\ApiResponse;

class LoginController extends Controller
{
    protected $authRepository;

    public function __construct()
    {
        $this->authRepository = new LaravelPassportAuthRepository();
    }

    /**
     * Login
     *
     * Allow authenticate login users by types, If everything is okay, you'll get a 200 OK response.
     *
     * @group AuthAdmin
     * @unauthenticated
     * @queryParam email string Can be a valid email user.
     * @queryParam password string Can be a valid password user.
     * @param Request $request
     * @return JsonResponse
     */
    public function login(Request $request): JsonResponse
    {

        try {
            $rules = [
                'email' => 'required|email',
                'password' => 'required|string'
            ];

            $messages = [
                'email.required' => 'Debe ingresar un email es requerido',
                'password.required' => 'Debe ingresar una contraseña es requerido',
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->passes()) {
                $guard = '';
                if (Admin::where('email', $request->email)->count()) {
                    $guard = Guard::ADMIN;
                } else if (Surgeon::where('email', $request->email)->count()) {
                    $guard = Guard::SURGEON;
                } else if (Assistant::where('email', $request->email)->count()) {
                    $guard = Guard::ASSISTANT;
                }

                $auth = $this->authRepository->login(
                    $request->input('email'),
                    $request->input('password'),
                    $guard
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

    /**
     * AuthAdmin Recovery Password
     *
     * Request to recovery password, If everything is okay, you'll get a 202 OK response whit resources.
     *
     * @group AuthAdmin
     * @unauthenticated
     * @bodyParam email string Can be a valid id number id.
     * @param RequestSendTokenRecoveryPassword $request
     * @return JsonResponse
     */
    public function sendTokenRecoveryPassword(RequestSendTokenRecoveryPassword $request): JsonResponse
    {
        try {
            if ($this->authRepository->sendTokenRecoveryPassword($request->email)) {
                return ApiResponse::Ok();
            }
            return ApiResponse::NotFound(['request' => $request->all()],'Email ingresado no válido.');
        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    /**
     * AuthAdmin Check Token Recovery Password
     *
     * Check token recovery password, If everything is okay, you'll get a 200 OK response whit resources.
     *
     * @group AuthAdmin
     * @unauthenticated
     * @bodyParam  token string required The Token of recovery password.
     * @param Request $request
     * @return JsonResponse
     */
    public function checkTokenRecoveryPassword(Request $request): JsonResponse
    {
        try {
            if ($this->authRepository->checkTokenRecoveryPassword($request->token)) {
                return ApiResponse::Ok();
            }
            return ApiResponse::NotAcceptable(['request' => $request->all()]);
        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function checkToken(Request $request): JsonResponse
    {
        try {
            $auth = null;
            if(request()->user('surgeon-api')){
                $auth = request()->user('surgeon-api');
            }
            if(request()->user('admin-api')){
                $auth = request()->user('admin-api');
            }
            if(request()->user('assistant-api')){
                $auth = request()->user('assistant-api');

            }
            if (!$auth) {
                return ApiResponse::Unauthorized(null, 'No se encontró el usuario');
            }
            return ApiResponse::Ok(null);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }

    }

    /**
     * AuthAdmin Set New Password
     *
     * Set new password, If everything is okay, you'll get a 200 OK response whit resources.
     *
     * @group AuthAdmin
     * @unauthenticated
     * @bodyParam  token string required The Token of recovery password.
     * @bodyParam  password string The Password of customer (optional).
     * @bodyParam  password_confirmation string The Confirmation of Password of customer (optional) required if password is sent.
     * @param RequestSetNewPassword $request
     * @return JsonResponse
     */
    public function setNewPassword(RequestSetNewPassword $request): JsonResponse
    {
        //$token, $email, $password, $password_confirmation
        try {

            if ($this->authRepository->setNewPassword($request->token, $request->password)) {
                return ApiResponse::Ok();
            }
            return ApiResponse::BadRequest(['request' => $request->all()]);

        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function changePassword(RequestChangePassword $request): JsonResponse
    {
        try {
            $auth = null;
            if($request->user_type === 'surgeon'){
                $auth = request()->user('surgeon-api');
            }
            if($request->user_type === 'admin'){
                $auth = request()->user('admin-api');
            }
            if($request->user_type === 'assistant'){
                $auth = request()->user('assistant-api');

            }

            if (!$auth) {
                return ApiResponse::NotFound();
            }

            if (!Hash::check($request->current_password, $auth->password)) {
                return ApiResponse::BadRequest(['request' => $request->all()], 'La contraseña actual no corresponde.');
            }
            $auth->password = bcrypt($request->password);

            if ($auth->save()) {
                return ApiResponse::Ok();
            }
            return ApiResponse::BadRequest(['request' => $request->all(), ' No ha sido posible cambiar la contraseña.']);

        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}
