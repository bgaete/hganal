import React, { useContext, useEffect, useState, useCallback } from 'react';
import CalendarSurgeonBlock from './CalendarSurgeonBlock';
import usePavilion from '../../../../../hooks/usePavilion';
import { ServiceAdmin } from '../../../../../services/Service';
import useClinic from '../../../../../hooks/useClinic';
import { v4 as uuid } from 'uuid';
import useScheduleEvents from '../../../../../hooks/useScheduleEvents';
import { set } from 'date-fns';
import { is } from 'date-fns/locale';

const ScheduleSurgeonBlock = ({ surgeon_id }) => {
    const { pavilions, getPavilions } = usePavilion();
 

    const [selectedClinic, setSelectedClinic] = useState('');
    const [selectedPavilion, setSelectedPavilion] = useState(-1);
    const [groupedPavilions, setGroupedPavilions] = useState({});
    const [clinics, setClinics] = useState([]);
  
    useEffect(() => {
        const loadSurgeonClinics = async () => {
            if (!surgeon_id) {
                console.warn('No se proporcionó un ID de cirujano válido.');
                return;
            }
    
            try {
                const response = await fetch(ServiceAdmin.CLINICS.GET_BY_SURGEON.replace(':id', surgeon_id), {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                });
    
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
    
                const data = await response.json();
    
                if (data?.data.surgeon?.clinics) {
                    const formattedClinics = data.data.surgeon?.clinics?.map((clinic) => ({
                        id: clinic.id,
                        name: clinic.name,
                        is_preferred: clinic.pivot?.is_preferred || false,
                    }));
                    setClinics(formattedClinics);
                } else {
                    console.error('La respuesta del servidor no contiene clínicas válidas.');
                    setClinics([]);
                }
            } catch (error) {
                console.error('Error al cargar clínicas por cirujano:', error);
                toastr.error('Error al cargar las clínicas del cirujano.');
                setClinics([]); // Aseguramos que la lista quede vacía en caso de error
            }
        };
    
        loadSurgeonClinics();
    }, [surgeon_id, setClinics]);
    

    useEffect(() => {
        if (selectedClinic) {
            getPavilions(selectedClinic);
        }
    }, [selectedClinic]);

    useEffect(() => {
        const grouped = pavilions.reduce((acc, pavilion) => {
            if (!acc[pavilion.clinic_id]) {
                acc[pavilion.clinic_id] = [];
            }
            acc[pavilion.clinic_id].push(pavilion);
            return acc;
        }, {});
        setGroupedPavilions(grouped);
    }, [pavilions]);

    return (
        <div className="col-md-12">
            <h4 className="mb-4">Horario médico de bloque</h4>

            <div className="mb-4">
                <label htmlFor="clinicSelector" className="form-label">
                    Seleccione una clínica
                </label>
                <select
                    id="clinicSelector"
                    className="form-select"
                    value={selectedClinic}
                    onChange={(e) => setSelectedClinic(e.target.value)}
                >
                    <option value="">Seleccione una clínica</option>
                    {clinics.map((clinic) => (
                        <option key={clinic.id} value={clinic.id}>
                            {clinic.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="row mb-4">
                {groupedPavilions[selectedClinic]?.map((pavilion) => (
                    <div className="col-md-auto" key={pavilion.id}>
                        <button
                            className={`btn ${selectedPavilion === pavilion.id ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => setSelectedPavilion(pavilion.id)}
                        >
                            <span className="bold">{pavilion.code}</span> - {pavilion.name}
                        </button>
                    </div>
                ))}
            </div>

            {selectedPavilion !== -1 && (
                <CalendarSurgeonBlock
                    selectedPavilion={selectedPavilion}
                    surgeon_id={surgeon_id}
                />
            )}
        </div>
    );
};

export default ScheduleSurgeonBlock;
