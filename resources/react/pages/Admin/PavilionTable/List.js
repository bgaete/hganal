import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import ListMonth from './TableMonth/ListMonth';
import ListWeek from './TableWeek/ListWeek';
import ListDay from './TableDay/ListDay';
import { PavilionContext } from '../../../context/Admin/PavilionContext'; // Asegúrate de que PavilionContext esté correctamente importado
import ErrorBoundary from '../components/ErrorBoundary';

const ListPavilion = ({ pavilions, currentMonth, clinicId }) => {
    const { selectedList } = useContext(PavilionContext);

    // Validaciones más robustas
    if (!pavilions || !Array.isArray(pavilions)) {
        return (
            <div className="alert alert-warning text-center py-5">
                <h5>No se encontraron pabellones disponibles</h5>
                <p>Por favor, verifique los datos proporcionados o seleccione otra clínica.</p>
            </div>
        );
    }

    if (!currentMonth || currentMonth === '') {
        return (
            <div className="alert alert-warning text-center py-5">
                <h5>Mes no especificado</h5>
                <p>No se ha especificado el mes actual.</p>
            </div>
        );
    }

    if (!clinicId || (typeof clinicId !== 'number' && typeof clinicId !== 'string')) {
        console.warn('Clinic ID is missing or invalid:', clinicId);
        return (
            <div className="alert alert-warning text-center py-5">
                <h5>Clínica no válida</h5>
                <p>Por favor, seleccione una clínica válida.</p>
            </div>
        );
    }

    // Convertir clinicId a número si es string
    const normalizedClinicId = typeof clinicId === 'string' ? parseInt(clinicId, 10) : clinicId;
    
    if (isNaN(normalizedClinicId)) {
        return (
            <div className="alert alert-danger text-center py-5">
                <h5>ID de clínica inválido</h5>
                <p>El ID de la clínica no es un número válido.</p>
            </div>
        );
    }

    const commonProps = {
        pavilions,
        currentMonth,
        clinicId: normalizedClinicId
    };

    const renderComponent = () => {
        switch (selectedList) {
            case 'LIST_PAVILION_MONTH':
                return (
                    <React.Suspense fallback={<div className="text-center py-4">Cargando vista mensual...</div>}>
                        <ListMonth {...commonProps} />
                    </React.Suspense>
                );
            case 'LIST_PAVILION_WEEK':
                return (
                    <React.Suspense fallback={<div className="text-center py-4">Cargando vista semanal...</div>}>
                        <ListWeek {...commonProps} />
                    </React.Suspense>
                );
            case 'LIST_PAVILION_DAY':
                return (
                    <React.Suspense fallback={<div className="text-center py-4">Cargando vista diaria...</div>}>
                        <ListDay {...commonProps} />
                    </React.Suspense>
                );
            default:
                return (
                    <div className="alert alert-info text-center py-4">
                        <h5>Vista no seleccionada</h5>
                        <p>Seleccione una vista válida (mensual, semanal o diaria).</p>
                        <small>Vista actual: {selectedList || 'No definida'}</small>
                    </div>
                );
        }
    };

    return (
        <ErrorBoundary onError={(error, errorInfo) => {
            console.error('ErrorBoundary caught an error:', error, errorInfo);
            // Aquí puedes agregar logging adicional o notificaciones
        }}>
            <div className="pavilion-list-container">
                {renderComponent()}
            </div>
        </ErrorBoundary>
    );
};

ListPavilion.propTypes = {
    pavilions: PropTypes.array.isRequired,
    currentMonth: PropTypes.string.isRequired,
    clinicId: PropTypes.number.isRequired,
};

ListPavilion.defaultProps = {
    pavilions: [],
    currentMonth: new Date().getMonth() + 1 + '',
    clinicId: 1,
};

export default ListPavilion;