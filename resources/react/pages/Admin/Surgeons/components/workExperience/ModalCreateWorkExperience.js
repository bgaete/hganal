import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import { ServiceAdmin } from '../../../../../services/Service';
import FormSurgeonWorkExperience from './FormSurgeonWorkExperience';
import useSurgeons from '../../../../../hooks/useSurgeons';
import useWorkExperience from '../../../../../hooks/useWorkExperience';

const ModalCreateWorkExperience = () => {
    const formId = 'work-experience-create-';

    const {
        showingModalSurgeonWorkExperienceCreate,
        hideModalSurgeonWorkExperienceCreate,
        onSuccessSurgeonWorkExperienceCreate,
        surgeonId,
    } = useContext(SurgeonContext);

    const { saveWorkExperience } = useWorkExperience();

    const defaultData = {
        job_title: '',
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
        saveWorkExperience(
            data,
            onSuccessSurgeonWorkExperienceCreate,
            handleClose
        );
    };

    const handleClose = () => {
        hideModalSurgeonWorkExperienceCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Cirujano"
            show={showingModalSurgeonWorkExperienceCreate}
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
            <FormSurgeonWorkExperience
                data={data}
                setData={setData}
                formId={formId}
            />
        </DefaultModal>
    );
};

export default ModalCreateWorkExperience;
