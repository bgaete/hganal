import React from 'react';

import moment from 'moment';

const FormAdverseEvent = ({ adverseEvent, setAdverseEvent }) => {
    const onChange = (e) => {

        console.log(e.target.name, e.target.value, { ...adverseEvent, [e.target.name]: e.target.value });

        if (e.target.name === 'date') {
            setAdverseEvent({
                ...adverseEvent,
                [e.target.name]: moment(e.target.value).format('YYYY-MM-DD'),
            });
        }
        else{
            setAdverseEvent({ ...adverseEvent, [e.target.name]: e.target.value });
        }
    };

    return (
        <form id="form-adverse-event" className="row g-3 needs-validation">
            <div className="col-12 mb-3">
                <label
                    htmlFor="form-adverse-event-date"
                    className="form-label font-22"
                >
                    Fecha del incidente
                </label>
                <input
                    type="date"
                    className="form-control"
                    id="form-adverse-event-date"
                    name="date"
                    value={moment(adverseEvent.date).format('YYYY-MM-DD')}
                    onChange={onChange}
                />
                <div className="invalid-feedback"></div>
            </div>
            <div className="col-12 mb-3">
                <label htmlFor="service" className="form-label font-22">
                    Servicio donde ocurrió el evento
                </label>
                {services.map((service, index) => (
                    <div className="form-check" key={index}>
                        <input
                            className="form-check-input"
                            type="radio"
                            name="service"
                            id={`service-${index}`}
                            value={service}
                            checked={adverseEvent.service === service}
                            onChange={onChange}
                        />
                        <label
                            className="form-check-label"
                            htmlFor={`service-${index}`}
                        >
                            {service}
                        </label>
                    </div>
                ))}
                <input hidden id="form-adverse-event-service" />
                <div className="invalid-feedback"></div>
            </div>
            <div className="col-12 mb-3">
                <label htmlFor="option" className="form-label font-22">
                    ¿Indique que opción describe el evento?
                </label>
                {options.map((option, index) => (
                    <div className="form-check" key={index}>
                        <input
                            className="form-check-input"
                            type="radio"
                            name="option"
                            id={`option-${index}`}
                            value={option}
                            checked={adverseEvent.option === option}
                            onChange={onChange}
                        />
                        <label
                            className="form-check-label"
                            htmlFor={`option-${index}`}
                        >
                            {option}
                        </label>
                    </div>
                ))}
                <input hidden id="form-adverse-event-option" />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label htmlFor="shift" className="form-label font-22">
                    Turno incidente
                </label>
                {shift.map((shift, index) => (
                    <div className="form-check" key={index}>
                        <input
                            className="form-check-input"
                            type="radio"
                            name="shift"
                            id={`shift-${index}`}
                            value={shift}
                            checked={adverseEvent.shift === shift}
                            onChange={onChange}
                        />
                        <label
                            className="form-check-label"
                            htmlFor={`shift-${index}`}
                        >
                            {shift}
                        </label>
                    </div>
                ))}
                <input hidden id="form-adverse-event-shift" />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label htmlFor="category" className="form-label font-22">
                    ¿A que categoría asignaría el evento?
                </label>
                {categories.map((category, index) => (
                    <div className="form-check" key={index}>
                        <input
                            className="form-check-input"
                            type="radio"
                            name="category"
                            id={`category-${index}`}
                            value={category}
                            checked={adverseEvent.category === category}
                            onChange={onChange}
                        />
                        <label
                            className="form-check-label"
                            htmlFor={`category-${index}`}
                        >
                            {category}
                        </label>
                    </div>
                ))}
                <input hidden id="form-adverse-event-category" />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label htmlFor="facts_ocurred" className="form-label font-22">
                    Escriba y explique como ocurrieron los hechos
                </label>
                <textarea
                    className="form-control"
                    id="form-adverse-event-facts_ocurred"
                    name="facts_ocurred"
                    value={adverseEvent.facts_ocurred}
                    onChange={onChange}
                />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label htmlFor="taken_actions" className="form-label font-22">
                    Escriba y explique las acciones tomadas
                </label>
                <textarea
                    className="form-control"
                    id="form-adverse-event-taken_actions"
                    name="taken_actions"
                    value={adverseEvent.taken_actions}
                    onChange={onChange}
                />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label
                    htmlFor="improvements_suggestion"
                    className="form-label font-22"
                >
                    Mejoras sugeridas
                </label>
                <textarea
                    className="form-control"
                    id="form-adverse-event-improvements_suggestion"
                    name="improvements_suggestion"
                    value={adverseEvent.improvements_suggestion}
                    onChange={onChange}
                />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label
                    htmlFor="professional_name"
                    className="form-label font-22"
                >
                    Nombre del profesional
                </label>
                <input
                    type="text"
                    className="form-control"
                    id="form-adverse-event-professional_name"
                    name="professional_name"
                    value={adverseEvent.professional_name}
                    onChange={onChange}
                />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label
                    htmlFor="professional_position"
                    className="form-label font-22"
                >
                    Cargo del profesional
                </label>

                {professional_positions.map((professional_position, index) => (
                    <div className="form-check" key={index}>
                        <input
                            className="form-check-input"
                            type="radio"
                            name="professional_position"
                            id={`professional_position-${index}`}
                            value={professional_position}
                            checked={
                                adverseEvent.professional_position === professional_position
                            }
                            onChange={onChange}
                        />
                        <label
                            className="form-check-label"
                            htmlFor={`professional_position-${index}`}
                        >
                            {professional_position}
                        </label>
                    </div>
                ))}
                <input hidden id="form-adverse-event-professional_position" />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label
                    htmlFor="professional_service"
                    className="form-label font-22"
                >
                    Servicio al cual pertenece el profesional
                </label>
                {professional_services.map((professional_service, index) => (
                    <div className="form-check" key={index}>
                        <input
                            className="form-check-input"
                            type="radio"
                            name="professional_service"
                            id={`professional_service-${index}`}
                            value={professional_service}
                            checked={
                                adverseEvent.professional_service ===
                                professional_service
                            }
                            onChange={onChange}
                        />
                        <label
                            className="form-check-label"
                            htmlFor={`professional_service-${index}`}
                        >
                            {professional_service}
                        </label>
                    </div>
                ))}

                <input hidden id="form-adverse-event-professional_service" />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label
                    htmlFor="professional_email"
                    className="form-label font-22"
                >
                    Correo electrónico del profesional
                </label>
                <input
                    type="email"
                    className="form-control"
                    id="form-adverse-event-professional_email"
                    name="professional_email"
                    value={adverseEvent.professional_email}
                    onChange={onChange}
                />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label htmlFor="is_reported" className="form-label font-22">
                    ¿Paciente o familiar informado del incidente?
                </label>
                <div className="form-check">
                    <input
                        className="form-check-input"
                        type="radio"
                        name="is_reported"
                        id="form-adverse-event-si"
                        value="1"
                        checked={adverseEvent.is_reported == '1' || adverseEvent.is_reported == 1 }
                        onChange={onChange}
                    />
                    <label
                        className="form-check-label"
                        htmlFor="form-adverse-event-si"
                    >
                        Si
                    </label>
                </div>
                <div className="form-check">
                    <input
                        className="form-check-input"
                        type="radio"
                        name="is_reported"
                        id="form-adverse-event-no"
                        value="0"
                        checked={adverseEvent.is_reported == '0' || adverseEvent.is_reported == 0 }
                        onChange={onChange}
                    />
                    <label
                        className="form-check-label"
                        htmlFor="form-adverse-event-no"
                    >
                        No
                    </label>
                </div>
                <input hidden id="form-adverse-event-is_reported" />
                <div className="invalid-feedback"></div>
            </div>

            <div className="col-12 mb-3">
                <label
                    htmlFor="responsible_reported"
                    className="form-label font-22"
                >
                    Nombre de personal que informó
                </label>
                <input
                    type="text"
                    className="form-control"
                    id="form-adverse-event-responsible_reported"
                    name="responsible_reported"
                    value={adverseEvent.responsible_reported}
                    onChange={onChange}
                />
                <div className="invalid-feedback"></div>
            </div>
        </form>
    );
};

export default FormAdverseEvent;

const services = [
    'Esterilización',
    'Pabellón',
    'Recuperación',
    'Hospitalización',
    'Administrativo',
];

const options = [
    'Constancia de riego o condiciones inseguras (una situación con un potencial significativo para el daño pero no ocurrió el incidente)',
    'Incidente con daño leve (paciente sintomático con perdida de la función o daño máximo con intervención mínima o monitoreo a corto plazo)',
    'Incidente con daño grave (paciente con daño o perdida temporal de la función, requiere una intervención para apoyar o mantener la vida, cirugía mayor o reduciendo la esperanza de vida)',
    'Evento centinela (cualquier evento imprevisto que implique la muerte no relacionada con el curso natural de la cirugía o la condición subyacente el paciente generando un daño temporal grave)',
    'Near miss (casi incidente) una falta que no alcanzo a ser incidente',
    'Incidente sin daño (paciente asintomático, no hubo daño sin necesidad de tratamiento adicional)',
    'Incidente con daño moderado (paciente sintomático con el daño o la pérdida temporal de la función que requiere intervención adicional)',
    'Incidente con muerte',
];

const shift = ['Diurno', 'En Turno'];

const categories = [
    'Lesiones de piel y tejidos blandos',
    'Caída',
    'Complicaciones relacionadas con acceso venoso periférico',
    'Falta en preparación y administración de medicamentos',
    'Incidente asociado con otros dispositivos invasivos o no invasivos',
    'Aspiración pulmonar (bronco aspiración)',
    'Reacciones alérgicas',
    'Comportamiento de pacientes o familiares',
    'Comunicación',
    'Documentación',
    'Otro',
];

const professional_positions = [
    'Médico',
    'Anestesiólogo',
    'Enfermera',
    'Tens',
    'Auxiliar',
    'Administrativo',
];

const professional_services = [
    'Pre Anestesia',
    'Hospitalización',
    'Pabellón',
    'Recuperación',
    'Esterilización',
    'Administrativo',
];
