import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import { useParams, Link } from 'react-router-dom';
import { ADMIN_ROUTES } from '../../../../routes/AdminRoutes';
import useClinics from '../../../../hooks/useClinic';
import { ClinicContext } from '../../../../context/Admin/ClinicContext';
import ClinicInformation from './ClinicInformation';
import { AuthContext } from '../../../../context/AuthContext';

const Detail = () => {
    const { auth } = useContext(AuthContext);

    const can = (permission) =>
        !!(auth?.permissions || []).find((element) => element === permission);

    const { id } = useParams();

    const { clinic, getClinicId, loadingClinicId } = useClinics();

    console.log('=== DETAIL COMPONENT DEBUG ===');
    console.log('ID from URL:', id);
    console.log('Hook response - clinic:', clinic);
    console.log('Hook response - loadingClinicId:', loadingClinicId);
    console.log('Hook response - getClinicId function:', typeof getClinicId);
    console.log('================================');

    useEffect(() => {
        if (id) {
            console.log('🔄 Ejecutando getClinicId con ID:', id);
            try {
                getClinicId(id);
                console.log('✅ getClinicId ejecutado correctamente');
            } catch (error) {
                console.error('❌ Error ejecutando getClinicId:', error);
            }
        } else {
            console.warn('⚠️ No hay ID disponible');
        }
    }, [id]); // ✅ Solo dependencia de 'id', no de getClinicId

    const { showModalClinicEdit } = useContext(ClinicContext);

    // Función para construir la ruta de edición de manera segura
    const buildEditRoute = (clinicId) => {
        try {
            const basePath = ADMIN_ROUTES?.DETAIL_CLINICS?.path || '/admin/clinics/:id';
            return basePath.replace(':id', clinicId).replace(':clinic_id', clinicId);
        } catch (err) {
            console.error('Error construyendo ruta:', err);
            return '#';
        }
    };

    // Múltiples intentos de extraer los datos según diferentes estructuras posibles
    let clinicData = null;

    if (clinic) {
        console.log('🔍 Intentando extraer datos de clínica...');

        // Opción 1: estructura anidada con "clinic.pavilion"
        if (clinic.data && clinic.data['clinic.pavilion']) {
            clinicData = clinic.data['clinic.pavilion'];
            console.log('✅ Datos extraídos de clinic.data["clinic.pavilion"]:', clinicData);
        }
        // Opción 2: estructura directa con "clinic.pavilion"
        else if (clinic['clinic.pavilion']) {
            clinicData = clinic['clinic.pavilion'];
            console.log('✅ Datos extraídos de clinic["clinic.pavilion"]:', clinicData);
        }
        // Opción 3: datos directos en clinic
        else if (clinic.id || clinic.name) {
            clinicData = clinic;
            console.log('✅ Datos extraídos directamente de clinic:', clinicData);
        }
        // Opción 4: datos en clinic.data
        else if (clinic.data && (clinic.data.id || clinic.data.name)) {
            clinicData = clinic.data;
            console.log('✅ Datos extraídos de clinic.data:', clinicData);
        }
        // Si no se puede extraer
        else {
            console.error('❌ No se pudieron extraer datos válidos de:', clinic);
        }
    }

    console.log('📊 Datos finales de clínica:', clinicData);

    // Estados de loading
    if (loadingClinicId) {
        console.log('⏳ Mostrando estado de carga...');
        return (
            <div className="col-md-12">
                <DefaultContainer
                    title="Administración"
                    breadcrumbItem="Información de la clínica"
                    card
                >
                    <div className="text-center py-4">
                        <i className="mdi mdi-loading mdi-spin display-4 text-muted"></i>
                        <p className="text-muted mt-2">Cargando información de la clínica...</p>
                        <small className="text-muted">ID: {id}</small>
                    </div>
                </DefaultContainer>
            </div>
        );
    }

    // Si no hay datos y no está cargando
    if (!clinicData && !loadingClinicId && clinic !== null) {
        console.log('⚠️ No se encontraron datos de clínica');
        return (
            <div className="col-md-12">
                <DefaultContainer
                    title="Administración"
                    breadcrumbItem="Información de la clínica"
                    card
                >
                    <div className="alert alert-warning text-center">
                        <i className="mdi mdi-alert-circle-outline me-2"></i>
                        No se encontró la clínica con ID: {id}

                        <details className="mt-3">
                            <summary className="btn btn-link p-0">Ver datos recibidos (debug)</summary>
                            <div className="mt-2 p-3 bg-light rounded">
                                <h6>Hook useClinics response:</h6>
                                <pre className="text-start small mb-2">
                                    {JSON.stringify({ clinic, loadingClinicId }, null, 2)}
                                </pre>

                                <h6>URL Params:</h6>
                                <pre className="text-start small">
                                    {JSON.stringify({ id }, null, 2)}
                                </pre>
                            </div>
                        </details>

                        <div className="mt-3">
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => {
                                    console.log('🔄 Reintentando cargar clínica...');
                                    getClinicId(id);
                                }}
                            >
                                <i className="mdi mdi-refresh me-1"></i>
                                Reintentar
                            </button>
                        </div>
                    </div>
                </DefaultContainer>
            </div>
        );
    }

    // Si está en estado inicial (clinic es null)
    if (clinic === null) {
        console.log('🔄 Estado inicial, esperando respuesta...');
        return (
            <div className="col-md-12">
                <DefaultContainer
                    title="Administración"
                    breadcrumbItem="Información de la clínica"
                    card
                >
                    <div className="text-center py-4">
                        <i className="mdi mdi-clock-outline display-4 text-muted"></i>
                        <p className="text-muted mt-2">Preparando información...</p>
                        <small className="text-muted">ID: {id}</small>
                    </div>
                </DefaultContainer>
            </div>
        );
    }

    console.log('✅ Renderizando componente con datos válidos');

    return (
        <div className="col-md-12">
            <DefaultContainer
                title={`Clínica: ${clinicData?.name || 'Sin nombre'}`}
                breadcrumbItem="Información de la clínica"
                card
            >
                <div className="row">
                    {can('admin.clinics.update') && (
                        <div className="col text-right mb-3">
                            <button
                                onClick={() => {
                                    console.log('✏️ Editando clínica ID:', id);
                                    showModalClinicEdit(id, () => getClinicId(id));
                                }}
                                className="btn btn-warning btn-sm"
                                title="Editar clínica"
                                disabled={!clinicData}
                            >
                                <i className="mdi mdi-pencil me-1"></i>
                                Editar
                            </button>
                        </div>
                    )}

                    <div className="col-12">
                        <ClinicInformation clinic={clinicData} />
                    </div>
                </div>
            </DefaultContainer>
        </div>
    );
};

export default Detail;
