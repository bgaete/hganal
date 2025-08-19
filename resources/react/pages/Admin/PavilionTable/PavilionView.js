import React, { useContext, useEffect, useState, useRef } from 'react';
import { PavilionContext } from '../../../context/Admin/PavilionContext';
import useClinic from '../../../hooks/useClinic';
import ListPavilion from './List';

const PavilionView = ({ removeTopMargin = false}) => {
    const { clinics, getClinics, fetchPavilions } = useClinic();
    const { clinic, setClinicAndList } = useContext(PavilionContext);
    const [pavilions, setPavilions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [clinicId, setClinicId] = useState();
    const [currentMonth] = useState(new Date().getMonth() + 1);
    const isMounted = useRef(true);
    const [calendarType] = useState('LIST_PAVILION_MONTH');

    const loadPavilions = async (clinicIdToLoad) => {
        if (!clinicIdToLoad) return;
        setLoading(true);
        try {
            await fetchPavilions(clinicIdToLoad, currentMonth).then((res) => setPavilions(res));
        } catch (err) {
            console.error('Error al cargar los pabellones:', err);
            if (isMounted.current) {
                setError('Error al cargar los pabellones. Por favor, intente nuevamente.');
            }
        } finally {
            if (isMounted.current) {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        const initializeFromCache = async () => {
            try {
                if (clinics.length === 0) {
                    await getClinics();
                }
            } catch (err) {
                console.error('Error en la inicialización:', err);
                setError('Error al cargar las clínicas. Por favor, recargue la página.');
            }
        };

        initializeFromCache();
    }, [clinics, getClinics]);

    const handleClinicChange = async (e) => {
        const newClinicId = e.target.value;
        if (!newClinicId) {
            setError('Seleccione una clínica válida.');
            return;
        }

        if (newClinicId !== clinicId) {
            setError(null);
            setClinicId(newClinicId);
            setClinicAndList(newClinicId, calendarType);
            await loadPavilions(newClinicId);
        }
    };

    if (!clinics.length) {
        return (
            <div className="text-center mt-4">
                <div className="spinner-border text-primary">
                    <span className="visually-hidden">Cargando clínicas...</span>
                </div>
                <div className="mt-3 d-block">Cargando clínicas...</div>
            </div>
        );
    }

    return (
        <>
            <style>
            {`
            .page-content {
                padding: 10px 20px;
            }
            `}
            </style>
            <div className={`px-4 ${removeTopMargin ? 'px-2' : 'mt-5'}`}>
                {error && (
                    <div className="alert alert-danger mb-4" role="alert">
                        {error}
                    </div>
                )}

                <div className="row">
                    <div className={`form-group  col-md-6 ${removeTopMargin ? 'mt-3' : 'mt-5'}`}>
                        <label htmlFor="clinic-select">Selecciona una clínica:</label>
                        <select
                            className="form-control"
                            id="clinic-select"
                            value={clinicId || ''}
                            onChange={handleClinicChange}
                        >
                            <option value="">-- Seleccionar --</option>
                            {clinics.map((clinic) => (
                                <option key={clinic.id} value={clinic.id}>
                                    {clinic.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {!clinicId ? (
                <p className="text-center mt-4">Por favor, selecciona una clínica para ver los pabellones.</p>
            ) : loading ? (
                <p className="text-center mt-4">Cargando pabellones...</p>
            ) : (
                <ListPavilion
                    pavilions={pavilions}
                    currentMonth={currentMonth.toString()} // Convertir a string
                    clinicId={parseInt(clinicId, 10)} // Convertir a number
                />
            )}
        </>
    );
};

export default PavilionView;