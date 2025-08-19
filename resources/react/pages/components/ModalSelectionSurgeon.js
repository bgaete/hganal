import React, { useContext, useEffect, useState } from 'react';
import DefaultModal from '../../components/default/DefaultModal';
import { ModalSelectionSurgeonContext } from '../../context/ModalSelectionSurgeonContext';
import useAssistantSugeon from '../../hooks/useAssistantSurgeon';
import { AuthContext } from '../../context/AuthContext';
import LazyLoading from '../../components/LazyLoading';
import CardSurgeon from './CardSurgeon';
import { LOCAL_STORAGE_ENCRYPT } from '../../config';
import { AuthEntity } from '../../app/auth/domain/entities/AuthEntity';

const ModalSelectionSurgeon = () => {
    const formId = 'surgeon-selection-';

    const {
        showingModalSurgeonSelection,
        hideModalSurgeonSelection,
        setSurgeonSelected,
    } = useContext(ModalSelectionSurgeonContext);

    const { auth } = useContext(AuthContext);

    const { surgeons, loadingSurgeons, getSurgeons } = useAssistantSugeon();

    const [data, setData] = useState(null);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        if (auth && auth.userType === 'assistant') {
            getSurgeons(auth.id).then();
        }
    }, [auth]);

    useEffect(() => {
        let _auth = JSON.parse(
            localStorage.getItem(LOCAL_STORAGE_ENCRYPT.AUTH)
        );
        if (_auth) {
            setData(_auth.surgeonSelected);
        } else {
            setData(null);
        }
    }, [showingModalSurgeonSelection]);

    const store = () => {
        if (data == null) {
            toastr.error('Seleccione un cirujano.');
            return;
        }

        let _data = {
            address: data.address,
            email: data.email,
            firstName: data.first_name,
            id: data.id,
            idNumber: data.id_number,
            idNumberType: data.id_number_type,
            isBlock: data.is_block,
            lastName: data.last_name,
            phone: data.phone,
            phoneCode: data.phone_code,
            photo: data.photo,
            secondLastName: data.second_last_name,
            birthdate: data.birthdate,
        };

        setSurgeonSelected(_data);
        setData(_data);

        toastr.success('Cirujano seleccionado exitosamente.');
        handleClose();
    };

    const handleClose = () => {
        if (data == null) {
            toastr.error('Seleccione un cirujano.');
            return;
        }
        hideModalSurgeonSelection();
    };

    return (
        <DefaultModal
            title="Selección de cirujanos"
            show={showingModalSurgeonSelection}
            handleClose={handleClose}
            centered
            size="lg"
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
                        onClick={store}
                    >
                        <i className=" fa fa-save" /> Guardar
                    </button>
                )
            }
        >
            <div className="container">
                <div className="row">
                    {loadingSurgeons ? (
                        <LazyLoading height={100} />
                    ) : surgeons && surgeons.length > 0 ? (
                        surgeons.map((surgeon) => {
                            return (
                                <CardSurgeon
                                    surgeon={surgeon}
                                    data={data}
                                    setData={setData}
                                />
                            );
                        })
                    ) : (
                        <h3 className="text-center mt-3">
                            Debe tener al menos un medico asignado
                        </h3>
                    )}
                </div>
            </div>
        </DefaultModal>
    );
};

export default ModalSelectionSurgeon;
