import React, { useState, useCallback } from 'react';
import SweetAlert from 'sweetalert2';
import { ServiceAdmin } from '../services/Service';
import { getFormData } from '../helpers/globalUtils';

const useClinic = () => {
    const defaultClinic = {
        id: '',
        name: '',
        color: '',
        abreviation: '',
        phone: '',
        email: '',
        address: '',
    };

    const [loadingClinics, setLoadingClinics] = useState(false);
    const [clinics, setClinics] = useState([]);
    const [loadingClinicId, setLoadingClinicId] = useState(false);
    const [loadingUpdateClinicId, setLoadingUpdateClinicId] = useState(false);
    const [clinic, setClinic] = useState(null); // Cambiar defaultClinic por null para mejor manejo
    const [loadingPavilions, setLoadingPavilions] = useState(false);
    const [pavilions, setPavilions] = useState([]);

    const getClinics = useCallback(async () => {
        try {
            setLoadingClinics(true);
            const response = await fetch(ServiceAdmin.CLINICS.INDEX, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            });
            const data = await response.json();
            if (data.status === 'success') {
                setClinics(data.data.clinics || []);
            } else {
                console.error('Error al cargar clínicas:', data.message);
            }
        } catch (error) {
            console.error('Error al cargar clínicas:', error);
        } finally {
            setLoadingClinics(false);
        }
    }, []);

    const getClinicId = useCallback(
        async (clinicId) => {
            if (!clinicId) {
                console.error('El ID de la clínica es inválido o no fue proporcionado.');
                return;
            }

            try {
                setLoadingClinicId(true);
                setClinic(null); // Limpiar datos anteriores

                const url = ServiceAdmin.CLINICS.SHOW.replace(':id', clinicId);
                console.log('🌐 Realizando petición a:', url);

                const response = await fetch(url, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                });

                if (!response.ok) {
                    throw new Error(`Error al obtener la clínica: Código HTTP ${response.status}`);
                }

                const data = await response.json();
                console.log('📦 Respuesta completa del servidor:', data);

                if (data.status === 'success') {
                    // ✅ Intentar extraer datos de múltiples estructuras posibles
                    let clinicData = null;

                    // Opción 1: data.data.clinic (estructura esperada original)
                    if (data.data && data.data.clinic) {
                        clinicData = data.data.clinic;
                        console.log('✅ Datos extraídos de data.data.clinic:', clinicData);
                    }
                    // Opción 2: data.data["clinic.pavilion"] (estructura actual)
                    else if (data.data && data.data['clinic.pavilion']) {
                        clinicData = data.data['clinic.pavilion'];
                        console.log('✅ Datos extraídos de data.data["clinic.pavilion"]:', clinicData);
                    }
                    // Opción 3: directamente en data.data
                    else if (data.data && (data.data.id || data.data.name)) {
                        clinicData = data.data;
                        console.log('✅ Datos extraídos directamente de data.data:', clinicData);
                    }
                    // Opción 4: toda la respuesta (fallback)
                    else {
                        clinicData = data;
                        console.log('⚠️ Usando toda la respuesta como fallback:', clinicData);
                    }

                    if (clinicData && (clinicData.id || clinicData.name)) {
                        setClinic(clinicData);
                        console.log('✅ Clínica guardada exitosamente:', clinicData);
                    } else {
                        console.error('❌ No se encontraron datos válidos de clínica en la respuesta');
                        setClinic(defaultClinic);
                    }
                } else {
                    console.error('❌ Error en la respuesta del servidor:', data.message || 'Sin mensaje de error.');
                    setClinic(defaultClinic);
                }
            } catch (error) {
                console.error('❌ Error al intentar obtener la clínica:', error.message);
                setClinic(defaultClinic);
            } finally {
                setLoadingClinicId(false);
            }
        },
        [] // ✅ Sin dependencias para evitar loops
    );

    const destroyClinic = useCallback(async (id, name = 'este registro') => {
        const result = await SweetAlert.fire({
            title: '¿Estás seguro?',
            html: `Si eliminas <b>${name}</b>, la información será irrecuperable.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#92c755',
            cancelButtonColor: '#f22314',
            confirmButtonText: 'Sí, eliminar!',
            cancelButtonText: 'No, cancelar!',
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(ServiceAdmin.CLINICS.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                });

                if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

                const data = await response.json();
                if (data.status === 'success') {
                    toastr.success('Clínica eliminada correctamente.');
                    await getClinics();
                } else {
                    toastr.error('No se pudo eliminar la clínica.');
                    console.error('Error al eliminar clínica:', data.message);
                }
            } catch (error) {
                console.error('Error al eliminar clínica:', error);
                toastr.error('Ocurrió un error al intentar eliminar la clínica.');
            }
        }
    }, [getClinics]);

    const updateClinicId = useCallback(async (clinicUpdate, clinicId, onSuccessClinicEdit = null, handleClose = null) => {
        setLoadingUpdateClinicId(true);

        try {
            const formData = getFormData(clinicUpdate);
            const response = await fetch(ServiceAdmin.CLINICS.UPDATE.replace(':id', clinicId), {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

            const data = await response.json();
            if (data.status === 'success') {
                toastr.success('Clínica actualizada correctamente.');

                // ✅ Recargar datos después de actualizar (sin esperar)
                getClinicId(clinicId);

                if (onSuccessClinicEdit) onSuccessClinicEdit();
                if (handleClose) handleClose();
            } else {
                toastr.error('No se pudo actualizar la clínica.');
                console.error('Error al actualizar clínica:', data.message);
            }
        } catch (error) {
            console.error('Error al actualizar clínica:', error);
            toastr.error('Ocurrió un error al intentar actualizar la clínica.');
        } finally {
            setLoadingUpdateClinicId(false);
        }
    }, []); // ✅ Sin dependencias para evitar loops

    const fetchPavilions = useCallback(async (clinicId) => {
        try {
            setLoadingPavilions(true);

            const response = await fetch(
                ServiceAdmin.CLINICS.GET_PAVILION_BY_CLINIC.replace(':id', clinicId),
                {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                }
            );
            const data = await response.json();

            if (data.status === 'success') {
                setPavilions(data.data.pavilions || []);
                return data.data.pavilions || [];
            } else {
                console.error('Error al cargar pabellones:', data.message);
                return [];
            }
        } catch (error) {
            console.error('Error al cargar pabellones:', error);
            return [];
        } finally {
            setLoadingPavilions(false);
        }
    }, []);

    return {
        clinics,
        clinic,
        setClinic,
        loadingClinicId,
        getClinics,
        getClinicId,
        updateClinicId,
        destroyClinic,
        loadingUpdateClinicId,
        loadingClinics,
        pavilions,
        loadingPavilions,
        fetchPavilions,
    };
};

export default useClinic;
