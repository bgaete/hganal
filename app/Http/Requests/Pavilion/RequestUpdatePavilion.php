<?php

namespace App\Http\Requests\Pavilion;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Willywes\ApiResponse\ApiResponse;

class RequestUpdatePavilion extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'id' => 'required',
            'code' => 'required',
            'name' => 'required',
            'clinic_id' => 'required',
        ];
    }

    public function messages()
    {
        return [
            'id.required' => 'El pabellón es requerido.',
            'code.required' => 'El código es requerido.',
            'name.required' => 'El nombre es requerido.',
            'clinic_id.required' => 'La clínica es requerida.',
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(ApiResponse::JsonFieldValidationError($validator->errors()));
    }
}
