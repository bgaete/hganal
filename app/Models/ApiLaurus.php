<?php

namespace App\Models;

class laudusAPI
{

    public function __construct()
    {
        //host
        $this->hostAPI = "https://api.laudus.cl";
        //objeto para preservar los credenciales de acceso a la API
        $this->credential = array("token" => "", "expiration" => "");
        //objeto para representar la entidad Account (Cuenta del plan de cuentas contable)
        $this->account = array();
        //objeto para representar la entidad Customer (clientes)
        $this->customer = array();
    }

    /////////////////////////////////////////////////////////////////////////////////////////////////////////////

    public function obtenerToken()
    {
        //obtiene un token realizando un request a la API

        $vReturn = false;

        $this->credential = array();

        //esquema de request Login
        $requestLoginSchema = array("userName" => "", "password" => "", "companyVATId" => "");
        #se aplican los valores finales al esquema de request Login
        $requestLoginSchema["userName"] = "su nombre de usuario";
        $requestLoginSchema["password"] = "su clave de acceso";
        $requestLoginSchema["companyVATId"] = "el RUT de su empresa";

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
                echo "token = " . $this->credential->{"token"} . "\n\n";
                echo "expiration = " . $this->credential->{"expiration"} . "\n\n";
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

        return $vReturn;
    }

    public function isValidToken()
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

    public function storeCustomer($customer)
    {
        //se realiza el guardado de datos del cliente
        $vReturn = false;

        #se verifica la validez del token almacenado y si no lo fuera se obtiene uno nuevo
        if (!$this->isValidToken()) {
            echo "No se pudo obtener un token válido";
            return $vReturn;
        }

        try {
            #se contruye el request body en json
            $requestBodyJson = json_encode($this->customer);
            $request = curl_init($this->hostAPI . "/sales/customers");
            curl_setopt($request, CURLOPT_SSL_VERIFYPEER, false);
            curl_setopt($request, CURLOPT_CUSTOMREQUEST, "POST");
            curl_setopt($request, CURLOPT_POSTFIELDS, $requestBodyJson);
            curl_setopt($request, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($request, CURLOPT_HTTPHEADER, array(
                    "Accept: application/json",
                    "Authorization: Bearer " . $this->credential->{"token"},
                    "Content-type: application/json",
                    "Content-Length: " . strlen($requestBodyJson))
            );

            //make POST
            $respond = curl_exec($request);
            //respond status code
            $respondStatusCode = curl_getinfo($request, CURLINFO_HTTP_CODE);
            curl_close($request);


//            if ($respondStatusCode == 200) {
//                $vReturn = true;
//                $this->customer = json_decode($respond);
//                echo "customerId = " . $this->customer->{"customerId"} . "\n\n";
//                echo "name = " . $this->customer->{"name"} . "\n\n";
//                echo "legalName = " . $this->customer->{"legalName"} . "\n\n";
//            } else {
//                $vReturn = false;
//                $requestError = json_decode($respond);
//                $requestErrorMessage = "";
//                if (isset($requestError->{"message"})) {
//                    $requestErrorMessage = $requestError->{"message"};
//                }
//                echo "error get customer " . $requestErrorMessage . "\n\n";
//            }
        } catch (Exception $error) {
//            $vReturn = false;
//            echo "Unexpected error: ", $error->getMessage(), "\n";
        }

        return $vReturn;

    }

}
