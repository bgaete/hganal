import React, { useContext, useEffect, useState } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import { ClinicContext } from '../../../../context/Admin/ClinicContext';
import LazyLoading from '../../../../components/LazyLoading';
import useClinics from '../../../../hooks/useClinic';
import FormClinic from './FormClinic';

const ModalEditClinic = () => {
    const formId = 'clinics-edit-';
    const defaultClinic = {
        id: '',
        name: '',
        address: '',
        phone: '',
        email: '',
        abreviation: '',
        color: '',
    };

    const {
        showingModalClinicEdit,
        hideModalClinicEdit,
        clinicId,
        onSuccessClinicEdit,
    } = useContext(ClinicContext);

    const {
        loadingUpdateClinicId,
        updateClinicId,
        clinic,
        setClinic,
        loadingClinicId,
        getClinicId,
    } = useClinics();

    // Estado local para manejar los datos del formulario
    const [formData, setFormData] = useState(defaultClinic);
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    // Efecto para cargar datos cuando se abre el modal
    useEffect(() => {
        if (showingModalClinicEdit && clinicId) {
            console.log('🔄 Cargando datos para editar clínica ID:', clinicId);
            setIsDataLoaded(false);
            getClinicId(clinicId);
        }
    }, [showingModalClinicEdit, clinicId]);

    // Efecto para sincronizar datos del hook con el formulario
    useEffect(() => {
        if (clinic && clinic.id && showingModalClinicEdit) {
            console.log('✅ Sincronizando datos de clínica con formulario:', clinic);

            // Extraer datos según la estructura
            let clinicData = clinic;

            // Si viene de la estructura anidada
            if (clinic.data && clinic.data['clinic.pavilion']) {
                clinicData = clinic.data['clinic.pavilion'];
            } else if (clinic['clinic.pavilion']) {
                clinicData = clinic['clinic.pavilion'];
            }

            setFormData({
                id: clinicData.id || '',
                name: clinicData.name || '',
                address: clinicData.address === '-' ? '' : (clinicData.address || ''),
                phone: clinicData.phone === '-' ? '' : (clinicData.phone || ''),
                email: clinicData.email === '-' ? '' : (clinicData.email || ''),
                abreviation: clinicData.abreviation || '',
                color: clinicData.color || '',
            });

            setIsDataLoaded(true);
        }
    }, [clinic, showingModalClinicEdit]);

    const handleUpdate = () => {
        if (!formData.id || !clinicId) {
            console.error('❌ No se puede actualizar: faltan datos necesarios');
            return;
        }

        console.log('💾 Actualizando clínica con datos:', formData);
        updateClinicId(formData, clinicId, onSuccessClinicEdit, handleClose);
    };

    const handleClose = () => {
        console.log('🔒 Cerrando modal de edición');
        hideModalClinicEdit();
        resetForm();
    };

    const resetForm = () => {
        setFormData(defaultClinic);
        setIsDataLoaded(false);
        if (setClinic) {
            setClinic(null);
        }
    };

    const onExited = () => {
        console.log('🚪 Modal cerrado completamente');
        resetForm();
    };

    // Determinar si mostrar loading
    const shouldShowLoading = loadingClinicId || (showingModalClinicEdit && !isDataLoaded);

    return (
        <DefaultModal
            title={`Editar ${formData?.name || 'Clínica'}`}
            show={showingModalClinicEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateClinicId ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                        disabled
                    >
                        <i className="bx bx-loader bx-spin align-middle me-1" />
                        Actualizando...
                    </button>
                ) : (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm"
                        onClick={handleUpdate}
                        disabled={!isDataLoaded || !formData.id}
                    >
                        <i className="fa fa-save me-1" />
                        Actualizar
                    </button>
                )
            }
            cancelButton={
                <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={handleClose}
                    disabled={loadingUpdateClinicId}
                >
                    <i className="fa fa-times me-1" />
                    Cancelar
                </button>
            }
        >
            {shouldShowLoading ? (
                <div className="text-center py-4">
                    <LazyLoading height={200} />
                    <p className="text-muted mt-3">Cargando datos de la clínica...</p>
                </div>
            ) : isDataLoaded ? (
                <FormClinic
                    data={formData}
                    setData={setFormData}
                    formId={formId}
                />
            ) : (
                <div className="alert alert-warning text-center">
                    <i className="fa fa-exclamation-triangle me-2"></i>
                    No se pudieron cargar los datos de la clínica.
                    <div className="mt-2">
                        <button
                            className="btn btn-sm btn-primary"
                            onClick={() => getClinicId(clinicId)}
                        >
                            <i className="fa fa-refresh me-1"></i>
                            Reintentar
                        </button>
                    </div>
                </div>
            )}
        </DefaultModal>
    );
};

export default ModalEditClinic;
