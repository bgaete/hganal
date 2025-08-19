import React, { useContext, useState, useCallback } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { setInputError } from '../helpers/forms';
import { getFormData } from '../helpers/globalUtils';
import { AuthContext } from '../context/AuthContext';

const usePatients = () => {
    const defaultPatient = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        email: '',
        address: '', 
        phone_code: '+56',
        phone: '',
        contact_name: '',
        contact_phone_code: '+56',
        contact_phone: '',
        birthdate: '',
        is_active: true,
    };

    const [loadingPatients, setLoadingPatients] = useState(false);
    const [patients, setPatients] = useState([]);
    const [totalPatients, setTotalPatients] = useState(0); 
    const [patient, setPatient] = useState(defaultPatient);

    const [loadingPatientId, setLoadingPatientId] = useState(false);
    const [loadingUpdatePatientId, setLoadingUpdatePatientId] = useState(false);

    const { auth } = useContext(AuthContext);

    const getPatients = useCallback(async (page = 1, perPage = 10, search = '') => {
        try {
            setLoadingPatients(true);
            const url = new URL(ServiceAdmin.PATIENTS.INDEX, window.location.origin);
            url.searchParams.append('page', page);
            url.searchParams.append('per_page', perPage);
            if (search) {
                url.searchParams.append('search', search);
            }

            const response = await fetch(url.toString(), {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + (auth.token ?? ''),
                },
            });
            const data = await response.json();

            if (data.status === 'success') {
                setPatients(data.data.patients || []);
                setTotalPatients(data.data.total || 0);
            } else {
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingPatients(false);
        }
    }, [auth.token]); 

    const getPatientId = useCallback(async (patientId) => {
        try {
            setLoadingPatientId(true);
            const response = await fetch(
                ServiceAdmin.PATIENTS.SHOW.replace(':id', patientId),
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: 'Bearer ' + (auth.token ?? ''),
                    },
                }
            );
            const data = await response.json();
            if (data.status === 'success') {
                setPatient(data.data.patient);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingPatientId(false);
        }
    }, [auth.token]);

    const destroyPatient = (id, name = 'este registro') => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html: `Si eliminas al paciente <b>${name}</b>, la información será irrecuperable.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#92c755',
            cancelButtonColor: '#f22314 ',
            confirmButtonText: 'Si, eliminar!',
            cancelButtonText: 'No, cancelar!',
        }).then((result) => {
            if (result.value) {
                fetch(ServiceAdmin.PATIENTS.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: 'Bearer ' + (auth.token ?? ''),
                    },
                })
                    .then((r) => r.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success('Paciente eliminado correctamente.');
                            getPatients();
                        } else {
                            toastr.error('No se ha podido eliminar el paciente.');
                            getPatients();
                        }
                    });
            }
        });
    };

    const updatePatientId = (
        patientUpdate,
        patientId,
        onSuccessPatientEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdatePatientId(true);

        delete patientUpdate['pavilion_reservations'];
        let formData = getFormData(patientUpdate);

        fetch(ServiceAdmin.PATIENTS.UPDATE.replace(':id', patientId), {
            method: 'POST',
            headers: {
                Authorization: 'Bearer ' + (auth.token ?? ''),
            },
            body: formData,
        })
            .then((response) => response.json())
            .then((_patient) => {
                if (_patient && _patient.status === 'success') {
                    toastr.success('Paciente Actualizado.');
                    onSuccessPatientEdit?.();
                    handleClose?.();
                } else {
                    if (_patient.status === 'fields_validation') {
                        Object.entries(_patient.data).forEach(([field, messages]) => {
                            setInputError(field, messages[0]);
                        });
                    }
                    toastr.error(_patient.message);
                }
                setLoadingUpdatePatientId(false);
            })
            .catch(() => setLoadingUpdatePatientId(false));
    };

    return {
        // states
        patients,
        totalPatients,
        patient,

        // loading
        loadingPatients,
        loadingPatientId,
        loadingUpdatePatientId,

        // setters
        setPatient,
        setLoadingPatientId,

        // actions
        getPatients,
        getPatientId,
        destroyPatient,
        updatePatientId,
    };
};

export default usePatients;
