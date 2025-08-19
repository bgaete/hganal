import React, { useContext, useEffect } from 'react';
import { PavilionContext } from '../context/PavilionContext';
import useClinic from '../hooks/useClinic';

const ClinicSelector = () => {
    const { selectedClinic, setSelectedClinic } = useContext(PavilionContext);
    const { clinics, getClinics, loadingClinics } = useClinic();

    useEffect(() => {
        getClinics();
    }, [getClinics]);

    const handleClinicChange = (event) => {
        const clinicId = event.target.value;
        const clinic = clinics.find((c) => c.id === clinicId);
        setSelectedClinic(clinic || null);
    };

    return (
        <div className="form-group">
            <label htmlFor="clinicSelector">Seleccionar Clínica:</label>
            <select
                id="clinicSelector"
                className="form-control"
                value={selectedClinic?.id || ''}
                onChange={handleClinicChange}
                disabled={loadingClinics}
            >
                <option value="" disabled>
                    {loadingClinics ? 'Cargando...' : 'Selecciona una clínica'}
                </option>
                {clinics.map((clinic) => (
                    <option key={clinic.id} value={clinic.id}>
                        {clinic.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default ClinicSelector;