import React from 'react';

const ClinicInformation = ({ clinic }) => {
    // Función para validar email
    const isValidEmail = (email) => {
        return email && email !== '-' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    // Función para formatear teléfono
    const formatPhone = (phone) => {
        if (!phone || phone === '-') return 'No especificado';
        // Formato básico para números paraguayos
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length === 9) {
            return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
        }
        return phone;
    };

    // Función para verificar si un valor está vacío o es "-"
    const isEmpty = (value) => {
        return !value || value === '-' || value === '' || value === null || value === undefined;
    };

    // Función para obtener valor seguro
    const getValue = (value, defaultText = 'No especificado') => {
        return isEmpty(value) ? defaultText : value;
    };

    if (!clinic) {
        return (
            <div className="alert alert-warning" role="alert">
                <i className="mdi mdi-alert-circle-outline me-2"></i>
                No se encontró información de la clínica
            </div>
        );
    }

    console.log('ClinicInformation recibió clinic:', clinic); // Debug log

    return (
        <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
                <h5 className="card-title mb-0">
                    <i className="mdi mdi-hospital-building me-2"></i>
                    Información de la Clínica
                </h5>
            </div>
            <div className="card-body">
                <div className="row g-3">
                    {/* Nombre de la clínica */}
                    <div className="col-md-6">
                        <div className="info-group mb-3">
                            <label className="form-label fw-bold text-muted mb-1">
                                <i className="mdi mdi-office-building me-1"></i>
                                Clínica
                            </label>
                            <div className="info-value fs-6">
                                <span className={isEmpty(clinic.name) ? 'text-muted' : 'text-dark fw-semibold'}>
                                    {getValue(clinic.name)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Abreviación */}
                    <div className="col-md-6">
                        <div className="info-group mb-3">
                            <label className="form-label fw-bold text-muted mb-1">
                                <i className="mdi mdi-tag me-1"></i>
                                Abreviación
                            </label>
                            <div className="info-value fs-6">
                                {isEmpty(clinic.abreviation) ? (
                                    <span className="text-muted">N/A</span>
                                ) : (
                                    <span className="badge bg-secondary px-2 py-1">
                                        {clinic.abreviation}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Color identificativo */}
                    <div className="col-md-4">
                        <div className="info-group mb-3">
                            <label className="form-label fw-bold text-muted mb-1">
                                <i className="mdi mdi-palette me-1"></i>
                                Color Identificativo
                            </label>
                            <div className="info-value d-flex align-items-center">
                                <div
                                    className="color-indicator rounded me-2"
                                    style={{
                                        backgroundColor: clinic.color || '#6c757d',
                                        width: '32px',
                                        height: '32px',
                                        border: '2px solid #dee2e6'
                                    }}
                                    title={`Color: ${clinic.color || 'No definido'}`}
                                ></div>
                                <span className="text-muted small">
                                    {clinic.color || 'No definido'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Email */}
                    <div className="col-md-4">
                        <div className="info-group mb-3">
                            <label className="form-label fw-bold text-muted mb-1">
                                <i className="mdi mdi-email me-1"></i>
                                Email
                            </label>
                            <div className="info-value fs-6">
                                {!isEmpty(clinic.email) && clinic.email !== '-' ? (
                                    <a
                                        href={`mailto:${clinic.email}`}
                                        className={`text-decoration-none ${isValidEmail(clinic.email) ? 'text-primary' : 'text-danger'}`}
                                    >
                                        {clinic.email}
                                        {!isValidEmail(clinic.email) &&
                                            <i className="mdi mdi-alert-circle text-warning ms-1" title="Email inválido"></i>
                                        }
                                    </a>
                                ) : (
                                    <span className="text-muted">No especificado</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Teléfono */}
                    <div className="col-md-4">
                        <div className="info-group mb-3">
                            <label className="form-label fw-bold text-muted mb-1">
                                <i className="mdi mdi-phone me-1"></i>
                                Teléfono
                            </label>
                            <div className="info-value fs-6">
                                {!isEmpty(clinic.phone) && clinic.phone !== '-' ? (
                                    <a
                                        href={`tel:${clinic.phone}`}
                                        className="text-decoration-none text-primary"
                                    >
                                        {formatPhone(clinic.phone)}
                                    </a>
                                ) : (
                                    <span className="text-muted">No especificado</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Dirección */}
                    <div className="col-12">
                        <div className="info-group mb-3">
                            <label className="form-label fw-bold text-muted mb-1">
                                <i className="mdi mdi-map-marker me-1"></i>
                                Dirección
                            </label>
                            <div className="info-value fs-6">
                                {!isEmpty(clinic.address) && clinic.address !== '-' ? (
                                    <div className="d-flex align-items-start">
                                        <span className="flex-grow-1">{clinic.address}</span>
                                        <a
                                            href={`https://maps.google.com/?q=${encodeURIComponent(clinic.address)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-outline-primary btn-sm ms-2"
                                            title="Ver en Google Maps"
                                        >
                                            <i className="mdi mdi-open-in-new"></i>
                                        </a>
                                    </div>
                                ) : (
                                    <span className="text-muted">No especificada</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Información adicional si todos los campos están vacíos */}
                    {isEmpty(clinic.phone) && isEmpty(clinic.email) && isEmpty(clinic.address) && (
                        <div className="col-12">
                            <div className="alert alert-info">
                                <i className="mdi mdi-information-outline me-2"></i>
                                <strong>Información incompleta:</strong> Esta clínica necesita actualizar sus datos de contacto y dirección.
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ClinicInformation;
