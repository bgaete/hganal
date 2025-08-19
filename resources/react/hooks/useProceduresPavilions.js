import React, { useContext, useEffect, useState } from 'react';
import { FieldsValidationException } from '../app/shared/infrastructure/exceptions/FieldsValidationException';
import { ForbiddenException } from '../app/shared/infrastructure/exceptions/ForbiddenException';
import ProcedureController from '../app/pavilion-reservation/infrastructure/controllers/ProcedureController';
import { ProcedurePavilionEntity } from '../app/pavilion-reservation/domain/entities/ProcedurePavilionEntity';
const useProceduresPavilions = () => {
    const [loading, setLoading] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [errorFields, setErrorFields] = useState({});
    const [errorMessage, setErrorMessage] = useState(null);
    const [procedures, setProcedures] = useState([]);
    const [proceduresCategories, setProceduresCategories] = useState([]);
    const [pavilions, setPavilions] = useState([]);
    const [rooms, setRooms] = useState(null);

    useEffect(() => {
        const getProcedurePavilion = async () => {
            setLoading(true);
            setErrorMessage(null);

            const _procedureAndCategories =
                await ProcedureController.getProcedurePavilion();
            if (_procedureAndCategories instanceof FieldsValidationException) {
                setHasError(true);
                setErrorFields(_procedureAndCategories.data);
                setErrorMessage('Error de campos');
            }

            if (_procedureAndCategories instanceof ForbiddenException) {
                setHasError(true);
                setErrorFields({
                    email: [_procedureAndCategories.message],
                });
                setErrorMessage(_procedureAndCategories.message);
            }

            if (_procedureAndCategories instanceof ProcedurePavilionEntity) {
                setRooms(_procedureAndCategories.rooms);
                setPavilions(_procedureAndCategories.pavilions);
                setProceduresCategories(
                    _procedureAndCategories.procedure_categories
                );
                setProcedures(_procedureAndCategories.procedures);
            }
            setLoading(false);
        };

        getProcedurePavilion();
    }, []);

    return {
        procedures,
        proceduresCategories,
        pavilions,
        rooms,
        loading,
        hasError,
        setHasError,
        errorFields,
        errorMessage,
    };
};

export default useProceduresPavilions;
