import React, { useEffect, useState } from 'react';
import useClinic from '../../../../hooks/useClinic';

const FormPavilion = ({ data, setData, formId }) => {
    const { clinics, loadingClinics, getClinics } = useClinic(); // Incluye getClinics
    const [errors, setErrors] = useState({});

    const dataOnChange = (e) => {
        const { name, value } = e.target;
        setData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    useEffect(() => {
        getClinics(); // Cargar clínicas al montar
    }, [getClinics]);

    const validateForm = () => {
        const errors = {};
        if (!data.name) errors.name = "El nombre es obligatorio.";
        if (!data.code) errors.code = "El código es obligatorio.";
        if (!data.clinic_id) errors.clinic_id = "La clínica es obligatoria.";
        if (!data.description) errors.description = "La descripción es obligatoria.";
        return errors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        e.stopPropagation();

        const formErrors = validateForm();
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors); // Establece errores si los hay
        } else {
            // Aquí envías los datos
            console.log('Formulario enviado con datos:', data);
        }
    };

    return (
        <form id={formId} onSubmit={handleSubmit}>
            <div className="row">
                {/* Nombre del Pabellón */}
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">Nombre</label>
                        <input
                            type="text"
                            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                            id="name"
                            name="name"
                            value={data.name}
                            onChange={dataOnChange}
                            placeholder="Ej: Pabellón 0"
                        />
                        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                    </div>
                </div>

                {/* Código */}
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="code" className="form-label">Código</label>
                        <input
                            type="text"
                            className={`form-control ${errors.code ? 'is-invalid' : ''}`}
                            id="code"
                            name="code"
                            value={data.code}
                            onChange={dataOnChange}
                            placeholder="Ej: PAB-00"
                        />
                        {errors.code && <div className="invalid-feedback">{errors.code}</div>}
                    </div>
                </div>

                {/* Clínica */}
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="clinic_id" className="form-label">Clínica</label>
                        <select
                            className={`form-select ${errors.clinic_id ? 'is-invalid' : ''}`}
                            id="clinic_id"
                            name="clinic_id"
                            value={data.clinic_id}
                            onChange={dataOnChange}
                        >
                            <option value="">Seleccionar clínica</option>
                            {loadingClinics ? (
                                <option disabled>Cargando clínicas...</option>
                            ) : (
                                clinics.length > 0 ? (
                                    clinics.map((clinic) => (
                                        <option key={clinic.id} value={clinic.id}>
                                            {clinic.name}
                                        </option>
                                    ))
                                ) : (
                                    <option disabled>No hay clínicas disponibles</option>
                                )
                            )}
                        </select>
                        {errors.clinic_id && <div className="invalid-feedback">{errors.clinic_id}</div>}
                    </div>
                </div>

                {/* Descripción */}
                <div className="col-md-12">
                    <div className="mb-3">
                        <label htmlFor="description" className="form-label">Descripción</label>
                        <input
                            type="text"
                            className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                            id="description"
                            name="description"
                            value={data.description}
                            onChange={dataOnChange}
                            placeholder="Descripción del pabellón"
                        />
                        {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                    </div>
                </div>
            </div>
        </form>
    );
};

export default FormPavilion;
