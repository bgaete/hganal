import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import FormSurgeonTeam from './FormSurgeonTeam';
import useSurgeonTeam from '../../../../../hooks/admin/useSurgeonTeam';

const ModalCreateSurgeonTeam = () => {
    const formId = 'academic-background-create-';

    const {
        showingModalSurgeonTeamCreate,
        hideModalSurgeonTeamCreate,
        onSuccessSurgeonTeamCreate,
        surgeonId,
    } = useContext(SurgeonContext);

    const { saveSurgeonTeam } = useSurgeonTeam();

    const defaultData = {
        id_number: '',
        first_name: '',
        last_name: '',
        second_last_name: '',
        address: '',
        phone_code: '+56',
        role: '',
        surgeon_id: '',
    };

    const [data, setData] = useState(defaultData);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        setData({
            ...data,
            ['surgeon_id']: surgeonId,
        });
    }, [surgeonId]);

    const store = () => {
        saveSurgeonTeam(data, onSuccessSurgeonTeamCreate, handleClose);
    };

    const handleClose = () => {
        hideModalSurgeonTeamCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Cirujano"
            show={showingModalSurgeonTeamCreate}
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
            <FormSurgeonTeam data={data} setData={setData} formId={formId} />
        </DefaultModal>
    );
};

export default ModalCreateSurgeonTeam;
