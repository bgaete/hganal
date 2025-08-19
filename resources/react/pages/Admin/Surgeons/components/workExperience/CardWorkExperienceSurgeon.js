import React, { useContext, useEffect, useState } from 'react';
import moment from 'moment';
import useWorkExperience from '../../../../../hooks/useWorkExperience';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';

const CardWorkExperienceSurgeon = ({
    workExperience,
    getAllWorkExperiences,
}) => {
    const { destroyWorkExperience } = useWorkExperience();
    const { showModalSurgeonWorkExperienceEdit } = useContext(SurgeonContext);

    return (
        <div className="card">
            <div className="row">
                <div className="col">
                    <label className="font-size-18 bold">
                        {workExperience.job_title}
                    </label>
                </div>
                <div className="col-auto">
                    <span
                        onClick={() =>
                            showModalSurgeonWorkExperienceEdit(
                                workExperience.id,
                                getAllWorkExperiences
                            )
                        }
                        className="text-warning icon-pointer mx-2"
                        title="Editar"
                    >
                        <i className="ms-2 mdi mdi-pencil font-size-18" />
                    </span>
                    <span
                        onClick={() =>
                            destroyWorkExperience(
                                workExperience.id,
                                workExperience.job_title,
                                getAllWorkExperiences
                            )
                        }
                        className="text-danger icon-pointer mx-2"
                        title="Eliminar"
                    >
                        <i className="mdi mdi-delete font-size-18" />
                    </span>
                </div>
            </div>

            {/*<div className="col-md-12">*/}
            {/*    <div className="mx-auto">*/}
            {/*        <label className="font-size-18" >*/}
            {/*            {workExperience.institution}*/}
            {/*        </label>*/}
            {/*    </div>*/}
            {/*</div>*/}
            <div className="col-md-12">
                <div className="mx-auto">
                    <label className="font-size-18">
                        {moment(workExperience.start_date).format('MM/YYYY')} -{' '}
                        {workExperience.end_date
                            ? moment(workExperience.end_date).format('MM/YYYY')
                            : 'Actualidad'}
                    </label>
                </div>
            </div>
        </div>
    );
};

export default CardWorkExperienceSurgeon;
