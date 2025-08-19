import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import { ServiceAdmin } from '../../../../../services/Service';
import FormSurgeonAcademicBackground from './FormSurgeonAcademicBackground';
import useSurgeons from '../../../../../hooks/useSurgeons';
import useAcademicBackground from '../../../../../hooks/useAcademicBackground';

const ModalCreateAcademicBackground = () => {
    const formId = 'academic-background-create-';

    const {
        showingModalSurgeonAcademicBackgroundCreate,
        hideModalSurgeonAcademicBackgroundCreate,
        onSuccessSurgeonAcademicBackgroundCreate,
        surgeonId,
    } = useContext(SurgeonContext);

    const { saveAcademicBackground } = useAcademicBackground();

    const defaultData = {
        institution: '',
        title: '',
        start_date: '',
        end_date: '',
        attached: '',
        surgeon_id: null,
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
        saveAcademicBackground(
            data,
            onSuccessSurgeonAcademicBackgroundCreate,
            handleClose
        );
    };

    const handleClose = () => {
        hideModalSurgeonAcademicBackgroundCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Antecedente Académico"
            show={showingModalSurgeonAcademicBackgroundCreate}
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
            <FormSurgeonAcademicBackground
                data={data}
                setData={setData}
                formId={formId}
            />
        </DefaultModal>
    );
};

export default ModalCreateAcademicBackground;
