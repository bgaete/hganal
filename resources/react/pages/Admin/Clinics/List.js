import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { Link } from 'react-router-dom';
import { ADMIN_ROUTES } from '../../../routes/AdminRoutes';
import useClinic from '../../../hooks/useClinic';
import { ClinicContext } from '../../../context/Admin/ClinicContext';
import { AuthContext } from '../../../context/AuthContext';

const List = () => {
    // Estados básicos
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredClinics, setFilteredClinics] = useState([]);
    const [error, setError] = useState(null);

    // Hooks con manejo seguro de errores
    let clinicHook, authContext, clinicContext;

    try {
        clinicHook = useClinic();
        authContext = useContext(AuthContext);
        clinicContext = useContext(ClinicContext);
    } catch (err) {
        console.error('Error en hooks/contextos:', err);
        setError(`Error cargando componente: ${err.message}`);
    }

    // Extraer datos con valores por defecto seguros
    const clinics = clinicHook?.clinics || [];
    const loadingClinics = clinicHook?.loadingClinics || false;
    const getClinics = clinicHook?.getClinics || (() => {});
    const auth = authContext?.auth || {};
    const showModalClinicCreate = clinicContext?.showModalClinicCreate || (() => {});

    // Cargar clínicas al montar el componente
    useEffect(() => {
        try {
            if (typeof getClinics === 'function') {
                getClinics();
            }
        } catch (err) {
            console.error('Error cargando clínicas:', err);
            setError(`Error cargando datos: ${err.message}`);
        }
    }, []);

    // Filtrar clínicas
    useEffect(() => {
        try {
            if (!Array.isArray(clinics)) {
                setFilteredClinics([]);
                return;
            }

            if (!searchTerm.trim()) {
                setFilteredClinics(clinics);
            } else {
                const filtered = clinics.filter(clinic => {
                    if (!clinic) return false;

                    const searchLower = searchTerm.toLowerCase();
                    return [
                        clinic.name,
                        clinic.abreviation,
                        clinic.email,
                        clinic.phone,
                        clinic.address
                    ].some(field =>
                        field && field.toString().toLowerCase().includes(searchLower)
                    );
                });
                setFilteredClinics(filtered);
            }
        } catch (err) {
            console.error('Error filtrando clínicas:', err);
            setFilteredClinics([]);
        }
    }, [clinics, searchTerm]);

    // Función para verificar permisos
    const can = (permission) => {
        try {
            return auth?.permissions?.includes(permission) || false;
        } catch (err) {
            console.error('Error verificando permisos:', err);
            return false;
        }
    };

    // Función para construir ruta de edición
    const buildEditRoute = (clinicId) => {
        try {
            const basePath = ADMIN_ROUTES?.DETAIL_CLINICS?.path || '/admin/clinics/:id';
            return basePath.replace(':id', clinicId).replace(':clinic_id', clinicId);
        } catch (err) {
            console.error('Error construyendo ruta:', err);
            return '#';
        }
    };

    // Formatear teléfono
    const formatPhone = (phone) => {
        if (!phone) return '-';
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length === 9) {
            return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
        }
        return phone;
    };

    // Truncar texto
    const truncateText = (text, maxLength = 30) => {
        if (!text) return '-';
        return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
    };

    // Manejar actualización
    const handleRefresh = () => {
        try {
            if (typeof getClinics === 'function') {
                getClinics();
            }
            setSearchTerm('');
        } catch (err) {
            console.error('Error actualizando:', err);
        }
    };

    // Si hay error crítico, mostrar mensaje de error
    if (error) {
        return (
            <DefaultContainer title="Error" breadcrumbItem="Lista de Clínicas" card>
                <div className="alert alert-danger">
                    <h5>Error en el componente</h5>
                    <p>{error}</p>
                    <button
                        className="btn btn-primary"
                        onClick={() => window.location.reload()}
                    >
                        Recargar página
                    </button>
                </div>
            </DefaultContainer>
        );
    }

    // Definición de columnas simplificada
    const columns = [
        {
            text: 'ID',
            dataField: 'id',
            sort: true,
            formatter: (cell) => `#${cell}`,
        },
        {
            text: 'Nombre',
            dataField: 'name',
            sort: true,
            formatter: (cell) => cell || 'Sin nombre',
        },
        {
            text: 'Abreviación',
            dataField: 'abreviation',
            sort: true,
            formatter: (cell) => cell || '-',
        },
        {
            text: 'Color',
            dataField: 'color',
            sort: false,
            formatter: (cell) => (
                <div
                    style={{
                        backgroundColor: cell || '#ccc',
                        width: '30px',
                        height: '20px',
                        border: '1px solid #ddd'
                    }}
                ></div>
            ),
        },
        {
            text: 'Teléfono',
            dataField: 'phone',
            sort: true,
            formatter: (cell) => formatPhone(cell),
        },
        {
            text: 'Email',
            dataField: 'email',
            sort: true,
            formatter: (cell) => cell || '-',
        },
        {
            text: 'Acciones',
            dataField: '',
            sort: false,
            formatter: (cell, row) => (
                <div>
                    {can('admin.clinics.show') && (
                        <Link
                            to={buildEditRoute(row.id)}
                            className="btn btn-sm btn-warning me-1"
                            title="Editar"
                        >
                            <i className="mdi mdi-pencil"></i>
                        </Link>
                    )}
                </div>
            ),
        },
    ];

    return (
        <DefaultContainer
            title="Gestión de Clínicas"
            breadcrumbItem="Lista de Clínicas"
            card
        >
            <DefaultToolBar
                left={
                    <div className="d-flex align-items-center">
                        <input
                            type="text"
                            className="form-control form-control-sm me-2"
                            placeholder="Buscar..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ width: '200px' }}
                        />
                        <span className="badge bg-info">
                            {filteredClinics.length} clínicas
                        </span>
                    </div>
                }
                right={
                    <div className="d-flex gap-2">
                        <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={handleRefresh}
                            disabled={loadingClinics}
                        >
                            <i className="mdi mdi-refresh"></i>
                        </button>

                        <button
                            className="btn btn-info btn-sm"
                            onClick={() => {
                                console.log('=== DEBUG INFO ===');
                                console.log('ADMIN_ROUTES:', ADMIN_ROUTES);
                                console.log('DETAIL_CLINICS:', ADMIN_ROUTES?.DETAIL_CLINICS);
                                console.log('Ruta definida:', ADMIN_ROUTES?.DETAIL_CLINICS?.path);
                                console.log('Ruta para ID 2:', buildEditRoute(2));
                                console.log('Clinics disponibles:', clinics);
                                console.log('Clínica ID 2:', clinics.find(c => c.id === 2));
                                console.log('Auth:', auth);
                                console.log('==================');

                                // Test de navegación
                                const testRoute = buildEditRoute(2);
                                console.log('Navegando a:', testRoute);
                            }}
                        >
                            Debug
                        </button>

                        {can('admin.clinics.create') && (
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => {
                                    try {
                                        showModalClinicCreate(getClinics);
                                    } catch (err) {
                                        console.error('Error abriendo modal:', err);
                                    }
                                }}
                                disabled={loadingClinics}
                            >
                                <i className="mdi mdi-plus me-1"></i>
                                Nueva Clínica
                            </button>
                        )}
                    </div>
                }
            />

            {!loadingClinics && filteredClinics.length === 0 && searchTerm && (
                <div className="alert alert-info text-center">
                    No se encontraron clínicas que coincidan con "{searchTerm}"
                </div>
            )}

            <DefaultTable
                columns={columns}
                objects={filteredClinics}
                tableLoaded={!loadingClinics}
                pagination={true}
                order={true}
                noDataIndication={
                    loadingClinics ? 'Cargando...' : 'No hay clínicas registradas'
                }
            />
        </DefaultContainer>
    );
};

export default List;
