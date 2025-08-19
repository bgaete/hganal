import React, { useContext, useEffect, useState } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormAdverseEvent from './FormAdverseEvent';
import { ServicePostoperative } from '../../../../services/Service';
import { AuthContext } from '../../../../context/AuthContext';
import { setInputError } from '../../../../helpers/forms';
import toastr from 'toastr';


const ModalUpdateEvent = ({ onSuccess , adverseEventInitial}) => {

    const { auth } = useContext(AuthContext);

    const [sending, setSending] = useState(false);

    const [show, setShow] = useState(false);

    const [adverseEvent, setAdverseEvent] = useState(adverseEventInitial);

    const updateEvent = () => {
        setSending(true);
        fetch(ServicePostoperative.ADVERSE_EVENTS.UPDATE.replace(':id', adverseEvent.id), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + auth.token ?? '',
            },
            body: JSON.stringify({
                ...adverseEvent
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    onSuccess();
                    setShow(false);
                    setAdverseEvent(adverseEventInitial);
                    toastr.success(data.data.message);
                }

                if (
                    data.status ==
                    'fields_validation'
                ) {
                    Object.entries(
                        data.data
                    ).forEach(
                        (_error, key) => {
                            setInputError(
                                _error[0],
                                _error[1][0],
                                'form-adverse-event'
                            );
                        }
                    );
                }
             
                if(data.status === 'error'){
                    toastr.error(data.data.message);
                }
                    
            })
            .finally(() => {
                setSending(false);
            });
    };

    return (
        <>
            <div className="row px-3" style={{ width: 'max-content' }}>
                <div className="col-auto px-1">
                    <button
                        onClick={() => setShow(true)}
                        className="btn btn-warning btn-sm mx-2"
                        title="Editar Evento Adverso"
                    >
                        <i className="mdi mdi-edit" /> Editar Evento
                    </button>
                </div>
            </div>
            {show && (
                <DefaultModal
                    title="Agregar Evento Adverso"
                    show={show}
                    handleClose={() => {
                        setShow(false);
                        setAdverseEvent(adverseEventInitial);
                    }}
                    size={'lg'}
                    actionButton={
                        sending ? (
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
                                onClick={updateEvent}
                            >
                                <i className=" fa fa-save" /> Guardar
                            </button>
                        )
                    }
                >
                    <div
                        className="modal-body"
                        style={{ maxHeight: 'calc(100vh - 210px)', overflowY: 'auto' }}
                    >
                    <FormAdverseEvent
                        adverseEvent={adverseEvent}
                        setAdverseEvent={setAdverseEvent}
                    />
                    </div>
                </DefaultModal>
            )}
        </>
    );
};

export default ModalUpdateEvent;
