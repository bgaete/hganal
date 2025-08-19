import React, { useContext, useEffect, useState } from 'react';
import moment from 'moment';
import useAcademicBackground from '../../../../../hooks/useAcademicBackground';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';

const CardAcademicBackgroundSurgeon = ({
    academicBackground,
    getAllAcademicBackgrounds,
}) => {
    const { destroyAcademicBackground } = useAcademicBackground();
    const { showModalSurgeonAcademicBackgroundEdit } =
        useContext(SurgeonContext);

    return (
        <div className="card">
            <div className="row">
                <div className="col">
                    <label className="font-size-18 bold">
                        <a href={academicBackground.attached} target="_blank">
                            {academicBackground.title}
                        </a>
                    </label>
                </div>
                <div className="col-auto">
                    <span
                        onClick={() =>
                            showModalSurgeonAcademicBackgroundEdit(
                                academicBackground.id,
                                getAllAcademicBackgrounds
                            )
                        }
                        className="text-warning icon-pointer mx-2"
                        title="Editar"
                    >
                        <i className="ms-2 mdi mdi-pencil font-size-18" />
                    </span>
                    <span
                        onClick={() =>
                            destroyAcademicBackground(
                                academicBackground.id,
                                academicBackground.title,
                                getAllAcademicBackgrounds
                            )
                        }
                        className="text-danger icon-pointer mx-2"
                        title="Eliminar"
                    >
                        <i className="mdi mdi-delete font-size-18" />
                    </span>
                </div>
            </div>

            <div className="col-md-12">
                <div className="mx-auto">
                    <label className="font-size-18">
                        {academicBackground.institution}
                    </label>
                </div>
            </div>
            <div className="col-md-12">
                <div className="mx-auto">
                    <label className="font-size-18">
                        {moment(academicBackground.start_date).format(
                            'MM/YYYY'
                        )}{' '}
                        -{' '}
                        {academicBackground.end_date
                            ? moment(academicBackground.end_date).format(
                                  'MM/YYYY'
                              )
                            : 'Actualidad'}
                    </label>
                </div>
            </div>
        </div>
    );
};

export default CardAcademicBackgroundSurgeon;
