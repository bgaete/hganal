<?php

namespace App\Http\Requests\Auth;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Willywes\ApiResponse\ApiResponse;

class RequestSendTokenRecoveryPassword extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'email' => 'required|string',
        ];
    }

    public function messages()
    {
        return [
            'email.required' => 'El email es requerido.',
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(ApiResponse::JsonFieldValidationError($validator->errors()));
    }
}
