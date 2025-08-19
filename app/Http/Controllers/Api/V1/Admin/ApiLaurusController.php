<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use DateTime;

class ApiLaurusController extends Controller
{
    function __construct()
    {
        //host
        $this->hostAPI = "https://api.laudus.cl";
        //objeto para preservar los credenciales de acceso a la API
        $this->credential = array("token" => "", "expiration" => "");
        //objeto para representar la entidad Account (Cuenta del plan de cuentas contable)
        $this->account = array();
        //objeto para representar la entidad Customer (clientes)
        $this->patient = array();
    }

/////////////////////////////////////////////////////////////////////////////////////////////////////////////

    public
    function obtenerToken()
    {
        //obtiene un token realizando un request a la API

        $vReturn = false;

        $this->credential = array();

        $username = env('LAUDUS_USERNAME');
        $password = env('LAUDUS_PASSWORD');
        $companyVATId = env('LAUDUS_COMPANY_VAT_ID');

        //esquema de request Login
        $requestLoginSchema = array("" => $username, "" => $password, "" => $companyVATId);
        #se aplican los valores finales al esquema de request Login
        $requestLoginSchema["userName"] = $username;
        $requestLoginSchema["password"] = $password;
        $requestLoginSchema["companyVATId"] = $companyVATId;

        //se contruye el request body en json
        $requestBodyJson = json_encode($requestLoginSchema);

        try {
            $request = curl_init($this->hostAPI . "/security/login");
            curl_setopt($request, CURLOPT_SSL_VERIFYPEER, false);
            curl_setopt($request, CURLOPT_CUSTOMREQUEST, "POST");
            curl_setopt($request, CURLOPT_POSTFIELDS, $requestBodyJson);
            curl_setopt($request, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($request, CURLOPT_HTTPHEADER, array(
                    "Accept: application/json",
                    "Content-type: application/json",
                    "Content-Length: " . strlen($requestBodyJson))
            );
            //make post
            $respond = curl_exec($request);
            //respond status code
            $respondStatusCode = curl_getinfo($request, CURLINFO_HTTP_CODE);

            curl_close($request);

            if ($respondStatusCode == 200) {
                $vReturn = true;
                $this->credential = json_decode($respond);
            } else {
                $vReturn = false;
                $requestError = json_decode($respond);
                $requestErrorMessage = "";
                if (isset($requestError->{"message"})) {
                    $requestErrorMessage = $requestError->{"message"};
                }
                echo "error login " . $requestErrorMessage . "\n\n";
            }
        } catch (Exception $error) {
            $vReturn = false;
            echo "Unexpected error: ", $error->getMessage(), "\n";
        }

        return [$vReturn, $this->credential];
    }

    public
    function isValidToken()
    {
        #indica si el token almacenado en el objeto credential es válido
        #si el token almacenado no es válido obtiene un nuevo token e igualmente indica su validez

        $vReturn = true;

        if (isset($this->credential->{"expiration"})) {
            $ltNow = new DateTime("NOW");
            $ltNow = $ltNow->format('c');
            if ($this->credential->{"expiration"} < $ltNow) {
                return $this->obtenerToken();
            } else {
                return $vReturn;
            }

        } else {
            return $this->obtenerToken();
        }

    }

    public
    function storePatient($patient, $token)
    {

        //se realiza el guardado de datos del cliente
        $vReturn = false;

        #se verifica la validez del token almacenado y si no lo fuera se obtiene uno nuevo
        if (!$this->isValidToken()) {
            echo "No se pudo obtener un token válido";
            return $vReturn;
        }


        // create object json
        $arrayPatient = [
            'VATId' => $patient['id_number'],
            'name' => $patient['first_name'] . ' ' . $patient['last_name'] . ' ' . $patient['second_last_name'],
            'email' => $patient['email'],
            'address' => $patient['address'],
            'activityName' => 'paciente',
            'phone1' => $patient['phone_code'] . ' ' . $patient['phone'],
            'customFields' => [
                'id' => $patient['id'],
                'birthdate' => $patient['birthdate'],
                'allergies' => $patient['allergies'],
                '
                ' => $patient['emergency_email'],
            ],
            'addressBilling' => 'Sistema Online',
            'legalName' => 'Sistema Online',
            'countyBilling' => 'Sistema Online',
        ];

        try {
            #se contruye el request body en json
            $requestBodyJson = json_encode($arrayPatient);
            $request = curl_init($this->hostAPI . "/sales/customers");
            curl_setopt($request, CURLOPT_SSL_VERIFYPEER, false);
            curl_setopt($request, CURLOPT_CUSTOMREQUEST, "POST");
            curl_setopt($request, CURLOPT_POSTFIELDS, $requestBodyJson);
            curl_setopt($request, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($request, CURLOPT_HTTPHEADER, array(
                    "Accept: application/json",
                    "Authorization: Bearer " . $token,
                    "Content-type: application/json",
                    "Content-Length: " . strlen($requestBodyJson))
            );

            //make POST
            $respond = curl_exec($request);
            //respond status code
            $respondStatusCode = curl_getinfo($request, CURLINFO_HTTP_CODE);
            curl_close($request);

            if ($respondStatusCode == 200) {
                $vReturn = true;
                // $this->patient = json_decode($respond);
                // echo "customerId = " . $this->patient->{"customerId"} . "\n\n";
                // echo "name = " . $this->patient->{"name"} . "\n\n";
            } else {
                $vReturn = false;
                // $requestError = json_decode($respond);
                // $requestErrorMessage = "";
                // if (isset($requestError->{"message"})) {
                //     $requestErrorMessage = $requestError->{"message"};
                // }
                // echo "error get customer " . $requestErrorMessage . "\n\n";
            }
        } catch (Exception $error) {
            $vReturn = false;
            // echo "Unexpected error: ", $error->getMessage(), "\n";
        }

        return $vReturn;
    }

    // get all customers
    public function getCustomers($token)
    {
        try {

            $companyVATId = env('LAUDUS_COMPANY_VAT_ID');


            $request = curl_init($this->hostAPI . "/sales/customers/" . "?companyVATId=" . $companyVATId);


        } catch (Exception $error) {

        }
    }

}
