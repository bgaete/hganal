<?php

namespace App\Http\Requests\PatientReception;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Willywes\ApiResponse\ApiResponse;

class RequestPatientPreInscription extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'patient_id' => 'required',
            'id_number' => 'required|unique:patients,id_number,' . request()->input('patient_id'),
            'id_number_type' => 'required',
            'first_name' => 'required',
            'email' => 'required|email|unique:patients,email,' . request()->input('patient_id'),
            'phone_code' => 'required',
            'phone' => 'required|integer|digits:9',
            'contact_name' => 'required',
            'contact_phone_code' => 'required',
            'contact_phone' => 'required|integer|digits:9',
        ];
    }

    public function messages()
    {
        return [
            'patient_id.required' => 'El identificador del paciente es requerido.',
            'id_number.required' => 'El número de documento es requerido.',
            'id_number.unique' => 'El número de documento ya se encuentra registrado.',
            'inlet_temperature'=> 'La temperatura del paciente es requerida',
            'id_number_type.required' => 'El tipo de documento es requerido.',
            'first_name.required' => 'El nombre es requerido.',
            'last_name.required' => 'El apellido paterno es requerido.',
            'second_last_name.required' => 'El apellido materno es requerido.',
            'email.required' => 'El correo es requerido.',
            'email.email' => 'El correo es invalido.',
            'email.unique' => 'El correo ya se encuentra registrado.',
            'address.required' => 'La dirección es requerida.',
            'phone_code.required' => 'El código de teléfono es requerido.',
            'phone.required' => 'El teléfono es requerido.',
            'phone.integer' => 'El teléfono debe ser un número.',
            'contact_name.required' => 'El nombre de contacto es requerido.',
            'contact_phone_code.required' => 'El código de teléfono de contacto es requerido.',
            'contact_phone.required' => 'El teléfono de contacto es requerido.',
            'contact_phone.integer' => 'El teléfono de contacto debe ser un número.',
            'contact_phone.digits' => 'El teléfono debe ser de 9 digitos.',
            'phone.digits' => 'El teléfono debe ser de 9 digitos.',
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(ApiResponse::JsonFieldValidationError($validator->errors(), 'Error en Campos.'));
    }
}
