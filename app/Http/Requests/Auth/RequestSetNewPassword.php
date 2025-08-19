<?php

namespace App\Http\Requests\Auth;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Willywes\ApiResponse\ApiResponse;

class RequestSetNewPassword extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'password' => 'required|confirmed',
        ];
    }

    public function messages()
    {
        return [
            'password.required' => 'La contraseña es requerida.',
            'password.confirmed' => 'La contraseñas son diferentes.',
            'password_confirmation.required' => 'La confirmación de contraseña es requerida.',
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(ApiResponse::JsonFieldValidationError($validator->errors()));
    }
}
