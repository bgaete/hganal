import React, { useContext } from 'react';
import defaultUserAvatar from '../../assets/images/default-user.png';
import moment from 'moment';
import { AuthContext } from '../../context/AuthContext';

// Componente auxiliar para mostrar las clínicas
const ClinicsSection = ({ clinics, onCheckboxChange }) => (
  <div className="row mb-3 py-3">
    <div className="col-md-6 py-2">
      <span className="align-middle bold">Clínica(s) en que trabaja</span>
    </div>
    <div className="col-md-6 px-4">
      {/* Si no hay clínicas, mensaje */}
      {clinics.length === 0 && 'No hay clínicas asignadas'}

      {clinics.map((clinic) => (
        <div key={clinic.id} className="form-check mb-3">
          <input
            type="checkbox"
            readOnly
            className="form-check-input"
            id={`clinic-${clinic.id}`}
            checked={!!(clinic.pivot && clinic.pivot.surgeon_id)}
            onChange={() => onCheckboxChange(clinic.id)}
          />
          <label className="form-check-label" htmlFor={`clinic-${clinic.id}`}>
            {clinic.name}{' '}
            {clinic.pivot && clinic.pivot.is_preferred === 1 && (
              <small>
                <i> - Clínica Preferida</i>
              </small>
            )}
          </label>
        </div>
      ))}
    </div>
  </div>
);

const PersonalInformation = ({ data, isChangePassword = false }) => {
  const { showChangePasswordModal } = useContext(AuthContext);

  /**
   * Función para alternar color de fondo
   * en función del índice (zebra style).
   */
  const getZebraStyle = (index) => {
    return {
      backgroundColor: index % 2 === 0 ? '#eff2f7' : '#ffffff',
    };
  };

  /**
   * Se construye un arreglo `rows` donde cada elemento
   * describe:
   *  - label: título de la columna
   *  - value: valor a mostrar
   *  - show: condición para mostrar (true/false)
   */
  const rows = [ 
    {
      label: 'Nombre',
      value: `${data.full_name}`,
      show: true,
    },
    {
      label: 'Identificación',
      value: data.id_number,
      show: !!data.id_number,
    },
    {
      label: 'Email',
      value: data.email,
      show: true,
    },
    {
      label: 'Acrónimo',
      value: data.acronym,
      /**
       * Muestra esta fila si *existe* la propiedad
       * (aunque sea null).
       */
      show: Object.prototype.hasOwnProperty.call(data, 'acronym'),
    },
    {
      label: 'Teléfono',
      value: `${data.phone_code || ''}${data.phone || ''}`,
      // En el código original sólo se muestra si hay `data.address`.
      show: !!data.address,
    },
    {
      label: 'Dirección',
      value: data.address,
      show: !!data.address,
    },
    {
      label: 'Nombre contacto',
      value: data.contact_name,
      show: !!data.contact_name,
    },
    {
      label: 'Teléfono contacto',
      value: `${data.contact_phone_code || ''}${data.contact_phone || ''}`,
      show: !!data.contact_phone_code,
    },
    {
      label: 'Fecha de nacimiento',
      value: data.birthdate
        ? moment(data.birthdate).format('DD/MM/YYYY')
        : '',
      show: !!data.birthdate,
    },
    {
      label: 'Edad',
      value: data.birthdate
        ? moment().diff(data.birthdate, 'years')
        : '',
      show: !!data.birthdate,
    },
    {
      label: '¿Es médico de bloque?',
      value: data.is_block ? 'Si' : 'No',
      show: !!data.is_block,
    },
  ];

  /**
   * 1. Filtramos las filas que SÍ deben mostrarse (show: true).
   * 2. Iteramos sobre ellas para no "romper" el índice del zebra style
   *    cuando falte alguna propiedad.
   */
  const visibleRows = rows.filter((row) => row.show);

  return (
    <div className="col-md-12">
      {/* Sección del avatar/foto */}
      <div className="row">
        <div className="col-md-12 text-center mb-3">
          {data.hasOwnProperty('photo') && (
            <img
              src={
                data.photo
                  ? data.photo_url ?? data.photo
                  : defaultUserAvatar
              }
              className="rounded-circle bg-white"
              style={{
                width: '150px',
                height: '150px',
                objectFit: 'cover',
              }}
              alt="User Avatar"
            />
          )}
        </div>
      </div>

      <div className="row">
        {/* Mapeo de filas con zebra style */}
        {visibleRows.map((row, index) => (
          <React.Fragment key={index}>
            <div className="col-md-6 py-2" style={getZebraStyle(index)}>
              <span className="align-middle bold">{row.label}</span>
            </div>
            <div className="col-md-6 py-2" style={getZebraStyle(index)}>
              <span className="align-middle">{row.value}</span>
            </div>
          </React.Fragment>
        ))}

        {/* Clínicas (fuera de rows) */}
        {data?.clinics && (
          <ClinicsSection
            clinics={data.clinics}
            onCheckboxChange={data.handleClinicCheckbox}
          />
        )}

        {/* Opción para cambiar password (fuera de rows) */}
        {isChangePassword && (
          <>
            {/* Para mantener la misma “zebra” con el resto,
                usamos visibleRows.length como índice de fila */}
            <div
              className="col-md-6 py-2"
              style={getZebraStyle(visibleRows.length)}
            >
              <span className="align-middle bold">Password</span>
            </div>
            <div
              className="col-md-6 py-2"
              style={getZebraStyle(visibleRows.length)}
            >
              <span
                onClick={() => {
                  showChangePasswordModal();
                }}
                title="Editar"
                className="icon-pointer mx-2"
              >
                Editar <i className="mdi mdi-pencil font-size-18" />
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PersonalInformation;
