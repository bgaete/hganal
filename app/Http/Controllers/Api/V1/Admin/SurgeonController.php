<?php


namespace App\Http\Controllers\Api\V1\Admin;


use App\Http\Controllers\Api\ApiHelper;
use App\Models\DiscountSurgeon;
use App\Models\PavilionReservation;
use App\Packages\Hydra\Actions\Auth\HydraPasswordRegister;
use App\Packages\Hydra\Actions\Auth\HydraRecoveryPassword;
use Core\Surgeon\Infrastructure\Controllers\CreateSurgeonController;
use Core\Surgeon\Infrastructure\Controllers\DeleteAcademicBackgroundController;
use Core\Surgeon\Infrastructure\Controllers\DeleteScheduleBlockController;
use Core\Surgeon\Infrastructure\Controllers\DeleteSurgeonController;
use Core\Surgeon\Infrastructure\Controllers\DeleteSurgeonTeamController;
use Core\Surgeon\Infrastructure\Controllers\DeleteWorkExperienceController;
use Core\Surgeon\Infrastructure\Controllers\GetAcademicBackgroundController;
use Core\Surgeon\Infrastructure\Controllers\GetAllAcademicBackgroundsController;
use Core\Surgeon\Infrastructure\Controllers\GetAllSurgeonController;
use Core\Surgeon\Infrastructure\Controllers\GetAllSurgeonTeamsController;
use Core\Surgeon\Infrastructure\Controllers\GetAllWorkExperiencesController;
use Core\Surgeon\Infrastructure\Controllers\GetScheduleBlockController;
use Core\Surgeon\Infrastructure\Controllers\GetSurgeonController;
use Core\Surgeon\Infrastructure\Controllers\GetSurgeonTeamController;
use Core\Surgeon\Infrastructure\Controllers\GetWorkExperienceController;
use Core\Surgeon\Infrastructure\Controllers\SaveAcademicBackgroundController;
use Core\Surgeon\Infrastructure\Controllers\SaveScheduleBlockController;
use Core\Surgeon\Infrastructure\Controllers\SaveSurgeonTeamController;
use Core\Surgeon\Infrastructure\Controllers\SaveWorkExperienceController;
use Core\Surgeon\Infrastructure\Controllers\UpdateAcademicBackgroundController;
use Core\Surgeon\Infrastructure\Controllers\UpdateSurgeonController;
use Core\Surgeon\Infrastructure\Controllers\UpdateSurgeonTeamController;
use Core\Surgeon\Infrastructure\Controllers\UpdateWorkExperienceController;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;
use Exception;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Validation\ValidationException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Willywes\ApiResponse\ApiResponse;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\Surgeons;
use App\Models\Surgeon;
use App\Models\ClinicSurgeon;

class SurgeonController
{
    private $repository;

    private const CLINIC_SELECTION_ERROR = 'Debe seleccionar al menos una clínica.';

    /**
     * SurgeonController constructor.
     * @param EloquentSurgeonRepository $repository
     */
    public function __construct(EloquentSurgeonRepository $repository)
    {
        $this->repository = $repository;
    }

    public function index(): JsonResponse
    {
        try {
            $surgeons = Surgeon::with('clinics')->get();
            return ApiResponse::Ok(['surgeons' => $surgeons]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function show($id): JsonResponse
    {
        try {
            $surgeon = Surgeon::with('clinics')->findOrFail($id);
            return ApiResponse::Ok(['surgeon' => $surgeon]);
        } catch (ModelNotFoundException $exception) {
            return ApiResponse::NotFound('El cirujano no fue encontrado.');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getHistoricalIntervention($surgeon_id): JsonResponse
    {
        try {
            return ApiResponse::Ok(['surgeon_intervention' => PavilionReservation::where('surgeon_id', $surgeon_id)->get()]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }


    public function staffAnesthetist(Request $request): JsonResponse
    {
        try {
            $surgeon = Surgeon::find($request->id);

            if (!$surgeon) {
                return ApiResponse::JsonError(null, 'Procedimiento no encontrado.');
            }

            $surgeon->is_staff_anesthetist = $request->active;

            if ($surgeon->save()) {
                return ApiResponse::JsonSuccess(['surgeon' => $surgeon], 'Default staff anestesista ' . ($request->active ? ' activado ' : ' desactivado ') . ' correctamente.');
            }
            return ApiResponse::JsonError(null, 'No se ha podido activar/desactivar el default staff anestesista del cirujano.');

        } catch (\Exception $exception) {
            return ApiResponse::JsonError(null, 'Exception ' . $exception->getMessage());
        }
    }

    public function store(Request $request): JsonResponse
    {
        try {
            // Definición de reglas de validación
            $rules = [
                'id_number' => 'required|string',
                'id_number_type' => 'required|in:RUT',
                'first_name' => 'required|string',
                'last_name' => 'required|string',
                'second_last_name' => 'required|string',
                'email' => 'required|email|unique:surgeons,email',
                'address' => 'required|string',
                'phone_code' => 'required|string',
                'phone' => 'required|string',
                'birthdate' => 'required|date',
                'clinics' => 'required|min:1',
                'clinics.*.id' => ['required', 'integer', 'exists:clinics,id'],
                'clinics.*.is_preferred' => ['required', 'boolean'],
                'photo' => 'nullable|file|image|max:2048',
            ];

            $messages = [
                'id_number.required' => 'Debe ingresar un RUT. Es requerido.',
                'id_number_type.required' => 'Debe ingresar el tipo de RUT.',
                'first_name.required' => 'Debe ingresar un nombre. Es requerido.',
                'last_name.required' => 'Debe ingresar un apellido paterno. Es requerido.',
                'second_last_name.required' => 'Debe ingresar un apellido materno. Es requerido.',
                'email.required' => 'Debe ingresar un email. Es requerido.',
                'email.unique' => 'El email ingresado ya esta registrado.',
                'address.required' => 'Debe ingresar una dirección. Es requerido.',
                'phone_code.required' => 'Debe ingresar un código telefónico. Es requerido.',
                'phone.required' => 'Debe ingresar un teléfono. Es requerido.',
                'birthdate.required' => 'Debe ingresar una fecha de nacimiento.',
                'birthdate.date' => 'La fecha de nacimiento debe ser válida.',
                'email.required' => 'Debe ingresar un email.',
                'email.email' => 'Debe ingresar un email válido.',
                'clinics.required' => 'Debe proporcionar al menos una clínica.',
                'clinics.*.id.exists' => 'El ID de la clínica no es válido.',
            ];

            // Validar los datos de entrada
            $validator = \Validator::make($request->all(), $rules, $messages);
            if ($validator->fails()) {
                return ApiResponse::JsonFieldValidation($validator->errors());
            }

            $clinics = $request->input('clinics') ? json_decode($request->input('clinics'), true) : [];
            if (empty($clinics) || !is_array($clinics)) {
                return ApiResponse::JsonFieldValidation([
                    'clinics' => ['Debe seleccionar al menos una clínica.']
                ]);
            }

            // Manejo del archivo de foto
            $photo = null;
            if ($request->hasFile('photo')) {
                $file = $request->file('photo');
                $filename = 'photo_' . \Str::random(6) . '_' . now()->format('YmdHis') . '.' . $file->getClientOriginalExtension();
                $photo = $file->storeAs('public/surgeon/photo', $filename);
            }

            // Crear y guardar el nuevo cirujano
            $surgeon = new Surgeon();
            $surgeon->fill([
                'id_number' => $request->input('id_number'),
                'id_number_type' => $request->input('id_number_type'),
                'first_name' => $request->input('first_name'),
                'last_name' => $request->input('last_name'),
                'acronym' => $request->input('acronym'),
                'second_last_name' => $request->input('second_last_name'),
                'is_block' => filter_var($request->input('is_block', false), FILTER_VALIDATE_BOOLEAN),
                'email' => $request->input('email'),
                'address' => $request->input('address'),
                'phone_code' => $request->input('phone_code'),
                'phone' => $request->input('phone'),
                'birthdate' => $request->input('birthdate'),
                'password' => bcrypt($request->input('password')),
                'photo' => $photo,
            ]);

            $surgeon->save();
            // Guardar las clínicas asociadas al nuevo cirujano
            if ($this->saveClinicSurgeon($request, $surgeon)) {
                return ApiResponse::Created([
                    'surgeon' => [
                        'status' => true,
                        'message' => 'Cirujano creado exitosamente.',
                        'data' => $surgeon,
                    ],
                ]);
            } else {
                return ApiResponse::JsonFieldValidation([
                    'clinics' => [self::CLINIC_SELECTION_ERROR],
                ]);
            }
        } catch (ValidationException $exception) {
            return ApiResponse::JsonFieldValidation($exception->errors());
        } catch (Exception $exception) {
            Log::error($exception->getMessage());

            return ApiResponse::InternalServerError([
                'message' => 'Ocurrió un error al procesar la solicitud.',
                'error' => $exception->getMessage(),
            ]);
        }
    }

    public function update(Request $request, $id): JsonResponse
    {
        try {
            // Reglas de validación
            $rules = [
                'id_number' => 'required',
                'id_number_type' => 'required',
                'first_name' => 'required',
                'last_name' => 'required',
                'second_last_name' => 'required',
                'email' => 'required|email',
                'phone_code' => 'required',
                'phone' => 'required',
                'birthdate' => 'required|date',
                'clinics' => 'required|min:1',
                'clinics.*.id' => ['required', 'integer'],
                'clinics.*.is_preferred' => ['required', 'boolean'],
            ];

            $messages = [
                'id_number.required' => 'Debe ingresar un RUT. Es requerido.',
                'id_number_type.required' => 'Debe ingresar el tipo de RUT.',
                'first_name.required' => 'Debe ingresar un nombre. Es requerido.',
                'last_name.required' => 'Debe ingresar un apellido paterno. Es requerido.',
                'second_last_name.required' => 'Debe ingresar un apellido materno. Es requerido.',
                'email.required' => 'Debe ingresar un email. Es requerido.',
                'email.email' => 'Debe ingresar un email válido.',
                'address.required' => 'Debe ingresar una dirección. Es requerido.',
                'phone_code.required' => 'Debe ingresar un código telefónico. Es requerido.',
                'phone.required' => 'Debe ingresar un teléfono. Es requerido.',
                'birthdate.required' => 'Debe ingresar una fecha de nacimiento.',
                'birthdate.date' => 'La fecha de nacimiento debe ser válida.',
                'clinics.required' => 'Debe seleccionar al menos una clínica.',
                'clinics.array' => 'El formato de las clínicas es incorrecto.',
                'clinics.*.id.required' => 'Cada clínica debe tener un ID.',
                'clinics.*.id.integer' => 'El ID de la clínica debe ser un número.',
                'clinics.*.id.exists' => 'El ID de la clínica no existe.',
                'clinics.*.boolean' => 'El valor de preferencia debe ser verdadero o falso.',
            ];

            // Validar los datos de entrada
            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->fails()) {
                return ApiResponse::JsonFieldValidation($validator->errors());
            }

            $clinics = $request->input('clinics') ? json_decode($request->input('clinics'), true) : [];

            if (empty($clinics) || !is_array($clinics)) {
                return ApiResponse::JsonFieldValidation([
                    'clinics' => ['Debe seleccionar al menos una clínica.']
                ]);
            }

            // Buscar el cirujano
            $surgeon = Surgeon::findOrFail($id);

            // Manejo de archivo de foto
            if ($request->hasFile('photo')) {
                $file = $request->file('photo');
                $filename = 'photo_' . \Str::random(6) . '_' . date('YmdHis') . '.' . $file->getClientOriginalExtension();
                $photo = $file->storeAs('public/surgeon/photo', $filename);
                $surgeon->photo = $photo;
            }

            // Actualizar los datos del cirujano
            $surgeon->fill($request->only([
                'id_number',
                'id_number_type',
                'first_name',
                'last_name',
                'acronym',
                'second_last_name',
                'email',
                'address',
                'phone_code',
                'phone',
                'birthdate'
            ]));
            $surgeon->is_block = filter_var($request->input('is_block', $surgeon->is_block), FILTER_VALIDATE_BOOLEAN);

            if ($request->filled('password')) {
                $surgeon->password = bcrypt($request->input('password'));
            }

            $surgeon->save();

            // Validar si la decodificación fue exitosa
            if (!is_array($clinics)) {
                return ApiResponse::JsonFieldValidation([
                    'clinics' => ['El formato de las clínicas no es válido.']
                ]);
            }

            // Resto de tu lógica
            $clinicsCollection = collect($clinics);
            $preferredClinics = $clinicsCollection->filter(function ($clinic) {
                return $clinic['is_preferred'];
            });

            if ($preferredClinics->isEmpty()) {
                $clinicsCollection = $clinicsCollection->map(function ($clinic, $key) {
                    $clinic['is_preferred'] = $key === 0;
                    return $clinic;
                });
            } elseif ($preferredClinics->count() > 1) {
                return ApiResponse::JsonFieldValidation([
                    'clinics' => ['Solo puede haber una clínica preferida.']
                ]);
            }

            // Crear relaciones actualizadas
            $clinicsProcessed = $clinicsCollection->mapWithKeys(function ($clinic) {
                return [
                    $clinic['id'] => [
                        'is_preferred' => $clinic['is_preferred'],
                    ],
                ];
            });

            $surgeon = Surgeon::findOrFail($id);
            $surgeon->clinics()->sync($clinicsProcessed);

            return ApiResponse::Created([
                'surgeon' => [
                    'status' => true,
                    'message' => 'Cirujano actualizado exitosamente.',
                    'data' => $surgeon,
                ],
            ]);
        } catch (ValidationException $exception) {
            return ApiResponse::NotFound(['message' => 'El cirujano no fue encontrado.']);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroy($id): JsonResponse
    {
        try {
            $controller = new DeleteSurgeonController($this->repository);
            return ApiResponse::Ok(['surgeon' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function saveAcademicBackground(Request $request): JsonResponse
    {
        try {
            $rules = [
                'title' => 'required',
                'institution' => 'required',
                'start_date' => 'required',
            ];

            $messages = [
                'title.required' => 'El campo titulo es requerido.',
                'institution.required' => 'El campo institución es requerido.',
                'start_date.required' => 'El campo fecha de inicio es requerido.',
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if (!$validator->passes()) {
                return ApiResponse::JsonFieldValidation($validator->errors());
            }

            $controller = new SaveAcademicBackgroundController($this->repository);
            $academicBackground = $controller->__invoke(
                $request->input('title'),
                $request->input('institution'),
                $request->input('start_date'),
                $request->input('end_date'),
                $request->file('attached'),
                $request->input('surgeon_id'),
            );
            return ApiResponse::Created(['academicBackground' => $academicBackground]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    private function saveClinicSurgeon(Request $request, Surgeon $surgeon): JsonResponse
    {
        try {

            if (!$surgeon) {
                return response()->json([
                    'success' => false,
                    'message' => 'Cirujano no encontrado.',
                ], 404);
            }

            $clinics = $this->parseClinics($request->input('clinics'));
            $this->validateClinics($clinics);
            $clinics = $this->ensureSinglePreferredClinic($clinics);
            $surgeon->clinics()->detach(); // Eliminar asociaciones previas
            $this->associateClinics($surgeon, $clinics);

            return response()->json([
                'success' => true,
                'message' => 'Clínicas asociadas correctamente.',
            ]);
        } catch (Exception $exception) {
            Log::error($exception->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Ocurrió un error al guardar las clínicas.',
                'error' => $exception->getMessage(),
            ], 500);
        }
    }

    private function parseClinics($clinics)
    {
        if (is_array($clinics)) {
            return $clinics;
        }

        if (is_string($clinics)) {
            return json_decode($clinics, true);
        }

        ApiResponse::JsonFieldValidation([
            'clinics' => ['El formato de las clínicas no es válido.']
        ]);
    }

    private function validateClinics($clinics)
    {
        if (empty($clinics)) {
            ApiResponse::JsonFieldValidation([
                'clinics' => ['Debe proporcionar al menos una clínica.']
            ]);
        }

        if (!is_array($clinics)) {
            ApiResponse::JsonFieldValidation([
                'clinics' => ['El formato de las clínicas no es válido.']
            ]);
        }
    }

    private function ensureSinglePreferredClinic(array $clinics): array
    {
        $preferredClinics = collect($clinics)->filter(function ($clinic) {
            return $clinic['is_preferred'] ?? false;
        });

        if ($preferredClinics->count() > 1) {
            ApiResponse::JsonFieldValidation([
                'clinics' => ['Solo puede haber una clínica preferida.']
            ]);
        }

        if ($preferredClinics->isEmpty() && count($clinics) > 0) {
            $clinics[0]['is_preferred'] = true; // Marcar la primera como preferida
        }

        return $clinics;
    }

    private function associateClinics(Surgeon $surgeon, array $clinics)
    {
        foreach ($clinics as $clinic) {
            $surgeon->clinics()->attach($clinic['id'], [
                'is_preferred' => $clinic['is_preferred'] ?? false,
            ]);
        }
    }



    public function showAcademicBackground($id): JsonResponse
    {
        try {
            $controller = new GetAcademicBackgroundController($this->repository);
            return ApiResponse::Ok(['academicBackground' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function updateAcademicBackground(Request $request, $id): JsonResponse
    {
        $rules = [
            'title' => 'required',
            'institution' => 'required',
            'start_date' => 'required',
        ];

        $messages = [
            'title.required' => 'El campo titulo es requerido.',
            'institution.required' => 'El campo institucion es requerido.',
            'start_date.required' => 'El campo fecha de inicio es requerido.',
        ];
        $validator = Validator::make($request->all(), $rules, $messages);

        if (!$validator->passes()) {
            return ApiResponse::JsonFieldValidation($validator->errors());
        }

        try {
            $controller = new UpdateAcademicBackgroundController($this->repository);
            $academicBackground = $controller->__invoke(
                $id,
                $request->input('title'),
                $request->input('institution'),
                $request->input('start_date'),
                $request->input('end_date'),
                $request->file('attached'),
                $request->input('surgeon_id'),
            );
            return ApiResponse::Created(['academicBackground' => $academicBackground]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getAllAcademicBackgrounds($surgeonId): JsonResponse
    {
        try {
            $controller = new GetAllAcademicBackgroundsController($this->repository);
            return ApiResponse::Ok(['academicBackgrounds' => $controller->__invoke(intval($surgeonId))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroyAcademicBackground($id): JsonResponse
    {
        try {
            $controller = new DeleteAcademicBackgroundController($this->repository);
            return ApiResponse::Ok(['academicBackground' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function saveWorkExperience(Request $request): JsonResponse
    {
        try {
            $rules = [
                'job_title' => 'required',
                'start_date' => 'required',
            ];

            $messages = [
                'job_title.required' => 'El campo titulo es requerido.',
                'start_date.required' => 'El campo fecha de inicio es requerido.',
            ];
            $validator = Validator::make($request->all(), $rules, $messages);

            if (!$validator->passes()) {
                return ApiResponse::JsonFieldValidation($validator->errors());
            }

            $controller = new SaveWorkExperienceController($this->repository);
            $academicBackground = $controller->__invoke(
                $request->input('job_title'),
                $request->input('start_date'),
                $request->input('end_date'),
                $request->file('attached'),
                $request->input('surgeon_id'),
            );
            return ApiResponse::Created(['workExperience' => $academicBackground]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function showWorkExperience($id): JsonResponse
    {
        try {
            $controller = new GetWorkExperienceController($this->repository);
            return ApiResponse::Ok(['workExperience' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function updateWorkExperience(Request $request, $id): JsonResponse
    {
        $rules = [
            'job_title' => 'required',
            'start_date' => 'required',
        ];

        $messages = [
            'job_title.required' => 'El campo cargo es requerido.',
            'start_date.required' => 'El campo fecha de inicio es requerido.',
        ];
        $validator = Validator::make($request->all(), $rules, $messages);

        if (!$validator->passes()) {
            return ApiResponse::JsonFieldValidation($validator->errors());
        }

        try {
            $controller = new UpdateWorkExperienceController($this->repository);
            $academicBackground = $controller->__invoke(
                $id,
                $request->input('job_title'),
                $request->input('start_date'),
                $request->input('end_date'),
                $request->file('attached'),
                $request->input('surgeon_id'),
            );
            return ApiResponse::Created(['workExperience' => $academicBackground]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getAllWorkExperiences($surgeonId): JsonResponse
    {
        try {
            $controller = new GetAllWorkExperiencesController($this->repository);
            return ApiResponse::Ok(['workExperiences' => $controller->__invoke(intval($surgeonId))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroyWorkExperience($id): JsonResponse
    {
        try {
            $controller = new DeleteWorkExperienceController($this->repository);
            return ApiResponse::Ok(['workExperience' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getScheduleBlock(Request $request): JsonResponse
    {
        try {
            $controller = new GetScheduleBlockController($this->repository);
            return ApiResponse::Ok(['scheduleSurgeonBlock' => $controller->__invoke($request->input('surgeon_id'), $request->input('pavilion_id'))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function saveEventScheduleBlock(Request $request): JsonResponse
    {
        try {
            $controller = new saveScheduleBlockController($this->repository);
            return ApiResponse::Ok([
                'scheduleSurgeonBlock' => $controller->__invoke(
                    intval($request->input('surgeon_id')),
                    intval($request->input('pavilion_id')),
                    $request->input('start_date'),
                    $request->input('end_date')
                )
            ]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function deleteEventScheduleBlock(Request $request): JsonResponse
    {
        try {
            $controller = new deleteScheduleBlockController($this->repository);
            return ApiResponse::Ok(['scheduleSurgeonBlock' => $controller->__invoke(intval($request->input('id')))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function saveSurgeonTeam(Request $request): JsonResponse
    {
        try {
            $rules = [
                'id_number' => 'required',
                'first_name' => 'required',
                'last_name' => 'required',
                'second_last_name' => 'required',
                'address' => 'required',
                'phone' => 'required',
                'surgeon_id' => 'required',
                'role' => 'required',
            ];

            $messages = [
                'id_number.required' => 'El campo rut es requerido.',
                'first_name.required' => 'El campo nombre es requerido.',
                'last_name.required' => 'El campo apellido paterno es requerido.',
                'second_last_name.required' => 'El campo apellido materno es requerido.',
                'phone.required' => 'El campo numero de teléfono es requerido.',
                'surgeon_id.required' => 'El campo fecha de inicio es requerido.',
                'tole.required' => 'El campo rol es requerido.',
            ];
            $validator = Validator::make($request->all(), $rules, $messages);

            if (!$validator->passes()) {
                return ApiResponse::JsonFieldValidation($validator->errors());
            }

            $controller = new SaveSurgeonTeamController($this->repository);
            $academicBackground = $controller->__invoke(
                $request->input('id_number'),
                $request->input('first_name'),
                $request->input('last_name'),
                $request->input('second_last_name'),
                $request->input('address'),
                $request->input('phone_code'),
                $request->input('phone'),
                $request->input('role'),
                $request->input('surgeon_id'),
            );
            return ApiResponse::Created(['surgeonTeam' => $academicBackground]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function showSurgeonTeam($id): JsonResponse
    {
        try {
            $controller = new GetSurgeonTeamController($this->repository);
            return ApiResponse::Ok(['surgeonTeam' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function updateSurgeonTeam(Request $request, $id): JsonResponse
    {
        $rules = [
            'id_number' => 'required',
            'first_name' => 'required',
            'last_name' => 'required',
            'second_last_name' => 'required',
            'address' => 'required',
            'phone' => 'required',
            'surgeon_id' => 'required',
            'role' => 'required',
        ];

        $messages = [
            'id_number.required' => 'El campo rut es requerido.',
            'first_name.required' => 'El campo nombre es requerido.',
            'last_name.required' => 'El campo apellido paterno es requerido.',
            'second_last_name.required' => 'El campo apellido materno es requerido.',
            'phone.required' => 'El campo numero de teléfono es requerido.',
            'surgeon_id.required' => 'El campo fecha de inicio es requerido.',
            'tole.required' => 'El campo rol es requerido.',
        ];
        $validator = Validator::make($request->all(), $rules, $messages);

        if (!$validator->passes()) {
            return ApiResponse::JsonFieldValidation($validator->errors());
        }

        try {
            $controller = new UpdateSurgeonTeamController($this->repository);
            $academicBackground = $controller->__invoke(
                $request->input('id'),
                $request->input('id_number'),
                $request->input('first_name'),
                $request->input('last_name'),
                $request->input('second_last_name'),
                $request->input('address'),
                $request->input('phone_code'),
                $request->input('phone'),
                $request->input('role'),
                $request->input('surgeon_id'),
            );
            return ApiResponse::Created(['surgeonTeam' => $academicBackground]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getAllSurgeonTeams($surgeonId): JsonResponse
    {
        try {
            $controller = new GetAllSurgeonTeamsController($this->repository);
            return ApiResponse::Ok(['surgeonTeams' => $controller->__invoke(intval($surgeonId))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroySurgeonTeam($id): JsonResponse
    {
        try {
            $controller = new DeleteSurgeonTeamController($this->repository);
            return ApiResponse::Ok(['surgeonTeam' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function export()
    {
        try {
            $surgeons = Surgeon::get()->toArray();
            $date = now()->format('Y-m-d');
            return Excel::download(new Surgeons($surgeons), 'Cirujanos-del-' . $date . '.xlsx');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getDiscountSurgeonProcedure($surgeonId): JsonResponse
    {
        try {
            return ApiResponse::Ok(['discount' => $this->repository->getDiscountSurgeonProcedure((int) $surgeonId)]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function saveDiscountSurgeon(Request $request, $surgeonId): JsonResponse
    {
        try {
            $discount_surgeon = new DiscountSurgeon();

            $discount_surgeon->surgeon_id = $surgeonId;
            $discount_surgeon->discount = (int) $request->discount;

            $discount_surgeon->save();

            $procedures = $request->procedures;

            $discount_surgeon->discount_procedures()->sync(array_column($procedures, 'id') ?? []);

            return ApiResponse::Ok(['discountSurgeon' => $discount_surgeon]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function editDiscountSurgeonProcedure($discountId): JsonResponse
    {
        try {
            $discount = DiscountSurgeon::with('discount_procedures')->findOrFail($discountId);
            return ApiResponse::Ok(['discount' => $discount]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function updateDiscountSurgeon(Request $request, $discountId): JsonResponse
    {
        try {
            $new_discount = (int) $request->discount;
            $surgeon_id = (int) $request->surgeonId;


            $old_discount = DiscountSurgeon::where('surgeon_id', $surgeon_id)
                ->where('discount', $new_discount)
                ->where('id', '!=', $discountId)
                ->get()
                ->toArray();

            if (!empty($old_discount)) {
                return ApiResponse::JsonError("Valor de descuento ya existe");
            }

            $discount = DiscountSurgeon::find($discountId);
            $discount->discount = $new_discount;
            $discount->save();


            $procedures = $request->procedures;

            $discount->discount_procedures()->sync(array_column($procedures, 'id') ?? []);

            return ApiResponse::Ok(['discountSurgeon' => '']);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroyDiscountSurgeon($discountId): JsonResponse
    {
        try {
            $discount = DiscountSurgeon::find($discountId);

            $discount->discount_procedures()->sync([]);
            return ApiResponse::Ok(['discountSurgeon' => $discount->delete()]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

}
