<?php

namespace App\Http\Requests\PavilionReservationToConfirmation;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Willywes\ApiResponse\ApiResponse;

class PavilionReservationToConfirmationUpdate extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'procedures' => 'present|array'
        ];
    }

    public function messages()
    {
        return [
            'procedures.min' => 'Debe seleccionar al menos un procedimiento',
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(ApiResponse::JsonFieldValidationError($validator->errors(), 'Error en Campos.'));
    }
}
