import React, { useContext, useEffect, useState } from 'react';
import DefaultModal from '../../../components/default/DefaultModal';
import LazyLoading from '../../../components/LazyLoading';
import toastr from 'toastr';
import { setCleanInputError, setInputError } from '../../../helpers/forms';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import usePatientReception from '../../../hooks/usePatientReception';
import RutValidator from 'w2-rut-validator';
import { useDropzone } from 'react-dropzone';
import previewPDF from '../../../assets/images/pdf-preview.png';
import previewFile from '../../../assets/images/preview-file.png';
import { v4 as uuid } from 'uuid';
import SweetAlert from 'sweetalert2';

const ModalMarkPatientReception = ({
    pavilionReservation,
    index,
    show,
    handleClose,
}) => {
    const newDate = new Date();

    const customValidatorDropZone = (file) => {
        if (file.size > 5000000) {
            return {
                message: `El archivo no puede pesar mas de ${5} MB`,
            };
        }
        return null;
    };

    const {
        storePatientReception,
        loadingStorePatientReception,
        updatePatientReceptionId,
        loadingUpdatePatientReceptionId,
    } = usePatientReception();
    const [files, setFiles] = useState([]);
    const { getRootProps, getInputProps, open, fileRejections } = useDropzone({
        noClick: true,
        noKeyboard: true,
        maxFiles: 10,
        validator: customValidatorDropZone,
        onDrop: (acceptedFiles) => {
            setFiles([]);
            setFiles(mapFiles(acceptedFiles));
        },
    });

    const mapFiles = (arrayFiles) => {
        return arrayFiles.map((file) => {
            if (file instanceof File) {
                if (file.type === 'application/pdf') {
                    return Object.assign(file, {
                        preview: previewPDF,
                        preview_url: URL.createObjectURL(file),
                    });
                }
                if (file.type.indexOf('image') > -1) {
                    return Object.assign(file, {
                        preview: URL.createObjectURL(file),
                        preview_url: URL.createObjectURL(file),
                    });
                }

                return Object.assign(file, {
                    preview: previewFile,
                    preview_url: URL.createObjectURL(file),
                });
            } else {
                let extension = file.file
                    .substring(file.file.lastIndexOf('.'))
                    .replace('.', '');
                if (extension === 'pdf') {
                    return Object.assign(file, {
                        preview: previewPDF,
                        preview_url: file.url,
                    });
                }
                if (
                    extension === 'png' ||
                    extension === 'jpg' ||
                    extension === 'jpeg'
                ) {
                    return Object.assign(file, {
                        preview: file.url,
                        preview_url: file.url,
                    });
                }

                return Object.assign(file, {
                    preview: previewFile,
                    preview_url: file.url,
                });
            }
        });
    };

    const thumbs = files.map((file) => {
        return (
            <div className="thumb" key={file.name}>
                <div className="thumb-inner">
                    <img
                        src={file.preview}
                        className="img-preview"
                        onLoad={() => {
                            URL.revokeObjectURL(file.preview);
                        }}
                        alt={'Archivo seleccionado'}
                        onClick={() => {
                            window.open(file.preview_url, '_blank');
                        }}
                    />
                </div>
            </div>
        );
    });

    const fileRejectionItems = fileRejections.map(({ file, errors }) => (
        <>
            <p className="mb-0">
                {file.path} - {Math.round(file.size / 1048576)} MB
            </p>

            {errors.map((e) => (
                <p key={uuid()}>{e.message}</p>
            ))}
        </>
    ));

    useEffect(() => {
        return () => files.forEach((file) => URL.revokeObjectURL(file.preview));
    }, []);

    const [patientReception, setPatientReception] = useState({
        patient_id: pavilionReservation.patient_id,
        id_number: pavilionReservation.patient.id_number,
        id_number_type: 'RUT',
        first_name: pavilionReservation.patient.first_name,
        last_name: pavilionReservation.patient.last_name,
        second_last_name: pavilionReservation.patient.second_last_name,
        email: pavilionReservation.patient.email,
        address: pavilionReservation.patient.address,
        phone_code: '+56',
        phone: pavilionReservation.patient.phone,
        contact_name: pavilionReservation.patient.contact_name,
        contact_phone_code: '+56',
        contact_phone: pavilionReservation.patient.contact_phone,
        birthdate: pavilionReservation.patient.birthdate,
        is_pcr_positive: pavilionReservation.patient_reception
            ? pavilionReservation.patient_reception.is_pcr_positive
            : 0,
        has_mobility_pass_enabled: pavilionReservation.patient_reception
            ? pavilionReservation.patient_reception.has_mobility_pass_enabled
            : 1,
        inlet_temperature: pavilionReservation.patient_reception
            ? pavilionReservation.patient_reception.inlet_temperature ?? ''
            : '',
        pavilion_reservation_id: pavilionReservation.id,
        date_admission: pavilionReservation.patient_reception
            ? pavilionReservation.patient_reception.date_admission
            : new Date(),
        age: moment().diff(pavilionReservation.patient.birthdate, 'years'),
        emergency_email: pavilionReservation.patient.emergency_email,
        files: [],
    });
    useEffect(() => {
        setPatientReception({
            ...patientReception,
            ['files']: files,
        });
    }, [files]);

    useEffect(() => {
        if (
            pavilionReservation.patient_reception &&
            pavilionReservation.patient_reception.patient_reception_exams
        ) {
            setFiles(
                mapFiles(
                    pavilionReservation.patient_reception
                        .patient_reception_exams
                )
            );
        }
    }, [pavilionReservation.patient_reception]);

    const patientReceptionOnChange = (e) => {
        setPatientReception({
            ...patientReception,
            [e.target.name]: e.target.value,
        });
    };

    const birthdateOnChange = (date) => {
        setPatientReception({
            ...patientReception,
            birthdate: date,
            age: moment().diff(date, 'years'),
        });
    };

    const dateAdmissionOnChange = (date) => {
        setPatientReception({
            ...patientReception,
            date_admission: date,
        });
    };

    const changeIsPCRPositive = () => {
        let isPositive = patientReception.is_pcr_positive === 1 ? 0 : 1;

        setPatientReception({
            ...patientReception,
            is_pcr_positive: isPositive,
        });
    };

    const changeHasMobilityPassEnabled = () => {
        let isEnabled =
            patientReception.has_mobility_pass_enabled === 1 ? 0 : 1;

        setPatientReception({
            ...patientReception,
            has_mobility_pass_enabled: isEnabled,
        });
    };

    const calculateAge = (e) => {
        const age = e.target.value
            ? moment().diff(patientReception.birthdate, 'years')
            : '';
        setPatientReception({
            ...patientReception,
            age: age === 0 ? '0' : age,
        });
    };

    const RutFormat = (e) => {
        if (RutValidator.isValid(e.target.value)) {
            setPatientReception({
                ...patientReception,
                id_number: RutValidator.format(e.target.value),
            });
        }
    };

    const RutValidate = (e) => {
        if (e.target.value && !RutValidator.validate(e.target.value)) {
            setInputError(
                'id_number',
                'El RUT ingresado no es correcto, intentalo de nuevo.'
            );
            toastr.warning(
                'El RUT ingresado no es correcto, intentalo de nuevo.'
            );
            setPatientReception({
                ...patientReception,
                id_number: '',
            });
        }
    };

    const store = () => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html:
                'Desea marcar la solicitud #' +
                patientReception.pavilion_reservation_id +
                ' como paciente recepcionado.',
            icon: 'question',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#34C38F',
            cancelButtonColor: '#F46A6A ',
            confirmButtonText: 'Confirmar',
            cancelButtonText: 'Cancelar',
            reverseButtons: false,
        }).then((result) => {
            if (result.isConfirmed) {
                if (
                    pavilionReservation.patient_reception &&
                    pavilionReservation.patient_reception
                        .pre_inscription_date_at
                ) {
                    updatePatientReceptionId(
                        patientReception,
                        pavilionReservation.patient_reception.id,
                        index,
                        handleClose
                    );
                } else {
                    storePatientReception(patientReception, index, handleClose);
                }
            }
        });
    };

    return (
        <DefaultModal
            title={`Confirmar recepción paciente solicitud #${pavilionReservation.id}`}
            show={show}
            handleClose={handleClose}
            size={'lg'}
            cancelButtonText="Salir"
            actionButton={
                loadingStorePatientReception ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Guardar
                    </button>
                ) : (
                    <button
                        type=" button"
                        className=" waves-effect btn btn-primary btn-sm"
                        onClick={store}
                    >
                        <i className=" fa fa-save" /> Guardar
                    </button>
                )
            }
        >
            {pavilionReservation ? (
                <div className="row">
                    {pavilionReservation.patient_reception &&
                    pavilionReservation.patient_reception
                        .pre_inscription_date_at ? (
                        <div className="col-12">
                            <div className="alert alert-info" role="alert">
                                La información proporcionada ha sido registrada
                                por el paciente el{' '}
                                {moment(
                                    pavilionReservation.patient_reception
                                        .pre_inscription_date_at,
                                    'YYYY-MM-DD HH:mm:ss'
                                ).format('DD/MM/YYYY HH:mm')}
                            </div>
                        </div>
                    ) : null}
                    <div className="col-md-12">
                        <div className="row">
                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="id_number"
                                        className="form-label"
                                    >
                                        RUT
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="id_number"
                                        name="id_number"
                                        value={patientReception.id_number}
                                        onChange={RutFormat}
                                        onBlur={RutValidate}
                                        onFocus={setCleanInputError}
                                        placeholder="RUT del paciente"
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="first_name"
                                        className="form-label"
                                    >
                                        Nombres
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="first_name"
                                        name="first_name"
                                        value={patientReception.first_name}
                                        onChange={patientReceptionOnChange}
                                        onFocus={setCleanInputError}
                                        placeholder="Nombres del paciente"
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="last_name"
                                        className="form-label"
                                    >
                                        Apellido Paterno
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="last_name"
                                        name="last_name"
                                        value={patientReception.last_name}
                                        onChange={patientReceptionOnChange}
                                        onFocus={setCleanInputError}
                                        placeholder="Apellido paterno del paciente"
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="second_last_name"
                                        className="form-label"
                                    >
                                        Apellido Materno
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="second_last_name"
                                        name="second_last_name"
                                        value={
                                            patientReception.second_last_name
                                        }
                                        onChange={patientReceptionOnChange}
                                        onFocus={setCleanInputError}
                                        placeholder="Apellido materno del paciente"
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="birthdate"
                                        className="form-label"
                                    >
                                        F. de Nacimiento{' '}
                                        {patientReception.age
                                            ? `(${patientReception.age} años)`
                                            : ''}
                                    </label>
                                    <DatePicker
                                        autoComplete="off"
                                        maxDate={newDate}
                                        dateFormat="dd/MM/yyyy"
                                        locale="es"
                                        name="birthdate"
                                        id="birthdate"
                                        selected={
                                            patientReception.birthdate
                                                ? new Date(
                                                      String(
                                                          patientReception.birthdate
                                                      ).length > 11
                                                          ? patientReception.birthdate
                                                          : patientReception.birthdate +
                                                            'T00:00:00'
                                                  )
                                                : ''
                                        }
                                        popperPlacement="right"
                                        placeholderText="Fecha de nacimiento del paciente"
                                        onChange={birthdateOnChange}
                                        className="form-control"
                                        onFocus={setCleanInputError}
                                        onBlur={calculateAge}
                                        showYearDropdown
                                        yearDropdownItemNumber={100}
                                        scrollableYearDropdown
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="phone"
                                        className="form-label"
                                    >
                                        Teléfono
                                    </label>
                                    <div className="input-group">
                                        <span
                                            className="input-group-text"
                                            id="basic-addon1"
                                        >
                                            {patientReception.phone_code}
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="phone"
                                            name="phone"
                                            value={patientReception.phone}
                                            onChange={patientReceptionOnChange}
                                            onFocus={setCleanInputError}
                                            placeholder="Teléfono del paciente"
                                        />
                                        <div className="invalid-feedback" />
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="email"
                                        className="form-label"
                                    >
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="email"
                                        name="email"
                                        value={patientReception.email}
                                        onChange={patientReceptionOnChange}
                                        onFocus={setCleanInputError}
                                        placeholder="Email del paciente"
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-12">
                                <div className="mb-3">
                                    <label
                                        htmlFor="address"
                                        className="form-label"
                                    >
                                        Dirección
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="address"
                                        name="address"
                                        value={patientReception.address}
                                        onChange={patientReceptionOnChange}
                                        onFocus={setCleanInputError}
                                        placeholder="Dirección del paciente"
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="date_admission"
                                        className="form-label"
                                    >
                                        Fecha hora de llegada
                                    </label>
                                    <DatePicker
                                        autoComplete="off"
                                        maxDate={newDate}
                                        dateFormat="dd/MM/yyyy hh:mm aa"
                                        locale="es"
                                        showTimeInput
                                        name="date_admission"
                                        id="date_admission"
                                        selected={
                                            patientReception.date_admission
                                                ? new Date(
                                                      String(
                                                          patientReception.date_admission
                                                      ).length > 11
                                                          ? patientReception.date_admission
                                                          : patientReception.date_admission +
                                                            'T00:00:00'
                                                  )
                                                : new Date()
                                        }
                                        popperPlacement="right"
                                        placeholderText="Fecha hora de llega del paciente"
                                        onChange={dateAdmissionOnChange}
                                        className="form-control"
                                        onFocus={setCleanInputError}
                                        showYearDropdown
                                        yearDropdownItemNumber={100}
                                        scrollableYearDropdown
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>
                            <div className="col-md-3">
                                <label htmlFor="address" className="form-label">
                                    Temperatura ºC
                                </label>
                                <input
                                    type="number"
                                    min={25}
                                    max={45}
                                    className="form-control"
                                    id="inlet_temperature"
                                    name="inlet_temperature"
                                    value={patientReception.inlet_temperature}
                                    onChange={patientReceptionOnChange}
                                    onFocus={setCleanInputError}
                                    placeholder="Ej 35"
                                />
                                <div className="invalid-feedback" />
                            </div>
                            <div className="col-md-2">
                                <div>
                                    <label
                                        htmlFor="address"
                                        className="form-label"
                                    >
                                        PCR
                                    </label>
                                </div>
                                <div className="mb-3">
                                    <input
                                        type="checkbox"
                                        value={patientReception.is_pcr_positive}
                                        className="btn-check"
                                        id="btn-check"
                                        autoComplete="off"
                                    />
                                    <label
                                        onClick={changeIsPCRPositive}
                                        style={{ borderRadius: 15 }}
                                        className={
                                            'btn ' +
                                            (patientReception.is_pcr_positive
                                                ? 'btn-danger'
                                                : 'btn-primary')
                                        }
                                        htmlFor="btn-check"
                                    >
                                        {patientReception.is_pcr_positive
                                            ? 'Positivo'
                                            : 'Negativo'}
                                    </label>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div>
                                    <label
                                        htmlFor="address"
                                        className="form-label"
                                    >
                                        ¿Tiene vacunas al día?
                                    </label>
                                </div>
                                <div className="mb-3">
                                    <input
                                        type="checkbox"
                                        value={
                                            patientReception.has_mobility_pass_enabled
                                        }
                                        className="btn-check"
                                        id="btn-check"
                                        autoComplete="off"
                                    />
                                    <label
                                        onClick={changeHasMobilityPassEnabled}
                                        style={{ borderRadius: 15 }}
                                        className={
                                            'btn ' +
                                            (!patientReception.has_mobility_pass_enabled
                                                ? 'btn-danger'
                                                : 'btn-primary')
                                        }
                                        htmlFor="btn-check"
                                    >
                                        {patientReception.has_mobility_pass_enabled
                                            ? 'Si'
                                            : 'No'}
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col">
                                <hr />
                                <div className="mb-3 h4 card-title">
                                    Datos del contacto paciente
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="contact_name"
                                        className="form-label"
                                    >
                                        Nombre del Contacto
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="contact_name"
                                        name="contact_name"
                                        value={patientReception.contact_name}
                                        onChange={patientReceptionOnChange}
                                        onFocus={setCleanInputError}
                                        placeholder="Nombre del contacto del paciente"
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="contact_phone"
                                        className="form-label"
                                    >
                                        Teléfono del Contacto
                                    </label>
                                    <div className="input-group">
                                        <span
                                            className="input-group-text"
                                            id="basic-addon1"
                                        >
                                            {
                                                patientReception.contact_phone_code
                                            }
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="contact_phone"
                                            name="contact_phone"
                                            value={
                                                patientReception.contact_phone
                                            }
                                            onChange={patientReceptionOnChange}
                                            onFocus={setCleanInputError}
                                            placeholder="Teléfono del contacto del  paciente"
                                        />
                                        <div className="invalid-feedback" />
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="emergency_email"
                                        className="form-label"
                                    >
                                        Correo de emergencia
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="emergency_email"
                                        name="emergency_email"
                                        value={patientReception.emergency_email}
                                        onChange={patientReceptionOnChange}
                                        onFocus={setCleanInputError}
                                        placeholder="Correo de emergencia del paciente"
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col">
                                <hr />
                                <div className="mb-3 h4 card-title">
                                    Archivos paciente
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-12">
                                <div
                                    {...getRootProps({
                                        className: 'dropzone text-center',
                                    })}
                                >
                                    <input {...getInputProps()} />
                                    <button
                                        onClick={open}
                                        className="btn btn-primary mt-4"
                                    >
                                        {' '}
                                        Seleccionar los archivos
                                    </button>
                                    <p>o suelta los documentos aquí</p>
                                    <div>{fileRejectionItems}</div>
                                    <aside className="thumbs-container">
                                        {thumbs}
                                    </aside>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalMarkPatientReception;
