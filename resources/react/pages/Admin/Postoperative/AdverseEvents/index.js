import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import DefaultTable from '../../../../components/default/DefaultTable';
import moment from 'moment';
import { ServicePostoperative } from '../../../../services/Service';
import { AuthContext } from '../../../../context/AuthContext';
import ModalUpdateEvent from '../Components/ModalUpdateEvent';
import { useParams } from 'react-router-dom';
import { ADMIN_ROUTES } from '../../../../routes/AdminRoutes';
import toastr from 'toastr';
import ModalCreateEvent from '../Components/ModalCreateEvent';
import { Link } from 'react-router-dom';


const AdverseEvents = () => {
    const { auth } = useContext(AuthContext);

    const { postoperativeId } = useParams();

    const [adverseEvents, setAdverseEvents] = useState([]);
    const [postoperative, setPostoperative] = useState({});
    const [loadingAdverseEvents, setLoadingAdverseEvents] = useState(false);

    useEffect(() => {
        if (postoperativeId) {
            getAdverseEvents();
        }
    }, [postoperativeId]);

    const getAdverseEvents = () => {
        setLoadingAdverseEvents(true);
        fetch(
            ServicePostoperative.ADVERSE_EVENTS.INDEX.replace(
                ':postoperativeId',
                postoperativeId
            ),
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + auth.token ?? '',
                },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setAdverseEvents(data.data.adverse_events ?? []);
                    setPostoperative(data.data.postoperative);
                }

                if (data.status === 'error') {
                    toastr.error(data.message);
                    window.location.href = ADMIN_ROUTES.POSTOPERATIVE.path;
                }

            })
            .finally(() => {
                setLoadingAdverseEvents(false);
            });
    };

    const columns = [
        {
            text: 'Fecha evento',
            dataField: 'date',
            sort: true,
            formatter: (cell, row) => {
                return (
                    <div className="text-center">
                        {moment(cell).format('DD/MM/YYYY')}
                    </div>
                );
            },
        },
        {
            text: 'Servicio donde ocurrió',
            dataField: 'service',
            sort: true,
        },
        {
            text: 'Opción del Evento',
            dataField: 'option',
            classes: 'text-wrap font-13',
            style: { minWidth: 500 },
            sort: true,
        },
        {
            text: 'Turno',
            dataField: 'shift',
            sort: true,
        },
        {
            text: 'Categoría',
            dataField: 'category',
            sort: true,
        },
        {
            text: 'Hechos Ocurridos',
            dataField: 'facts_occurred',
            sort: true,
        },
        {
            text: 'Acciones Tomadas',
            dataField: 'taken_actions',
            sort: true,
        },
        {
            text: 'Mejoras Sugeridas',
            dataField: 'improvements_suggestion',
            sort: true,
        },
        {
            text: 'Nombre Profesional',
            dataField: 'professional_name',
            sort: true,
        },
        {
            text: 'Cargo Profesional',
            dataField: 'professional_position',
            sort: true,
        },
        {
            text: 'Servicio al que pertenece',
            dataField: 'professional_service',
            sort: true,
        },
        {
            text: 'Correo Electrónico',
            dataField: 'professional_email',
            sort: true,
        },
        {
            text: 'Informado',
            dataField: 'is_reported',
            sort: true,
            formatter: (cell, row) => {
                return (
                    <div className="text-center">
                        {cell ?
                            <i className="fas fa-check text-success"></i>
                            :
                            <i className="fas fa-times text-danger"></i>
                        }
                    </div>
                );
            },
        },
        {
            text: 'Nombre Informante',
            dataField: 'responsible_reported',
            sort: true,
        },
    ];


    const actions = [{
        text: 'Editar Evento Adverso',
        dataField: '',
        sort: false,
        clases: 'nowrap-cell nowrap-cell-no-min',
        headerClases: 'nowrap-cell nowrap-cell-no-min',
        formatter: (cell, row) => {
            return <ModalUpdateEvent adverseEventInitial={row} onSuccess={getAdverseEvents} />;
        },
    }];


    const goBack = () => {
        const filter = localStorage.getItem('postoperative-filter');
        if (filter) {
            const { date, filterBy } = JSON.parse(filter);
            localStorage.setItem('postoperative-filter-force', JSON.stringify({ date, filterBy }));
        }
        window.history.back();
    }


    return (
        <DefaultContainer
            title="Recuperación"
            breadcrumbItem="Eventos Adversos"
            card
        >
            <div className="row mb-3">
                <div className="col-auto">
                    <button
                        // to={ADMIN_ROUTES.POSTOPERATIVE.path}
                        onClick={goBack}
                        className="btn btn-secondary btn-sm"
                    >
                        <i className="fas fa-arrow-left"></i> Volver
                    </button>
                </div>
                <div className='col'>
                    <h3 className="m-0">{postoperative.pavilion_reservation?.patient?.id_number} - {postoperative.pavilion_reservation?.patient?.full_name}</h3>
                    <p>
                        <b>Fecha Cirugía:</b> {moment(postoperative.pavilion_reservation?.start_date).format('DD/MM/YYYY')}

                    </p>
                </div>
                <div className="col-auto">
                    {
                        !postoperative.is_discharged &&
                        <ModalCreateEvent postoperativeId={postoperative.id} onSuccess={getAdverseEvents} />
                    }
                </div>
            </div>

            <DefaultTable
                columns={
                    postoperative.is_discharged ? columns : [...columns, ...actions]
                }
                objects={adverseEvents}
                tableLoaded={!loadingAdverseEvents}
                pagination={true}
                order={false}
                search={true}
            />

        </DefaultContainer>
    );
};

export default AdverseEvents;
