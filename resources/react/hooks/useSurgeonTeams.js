import React, { useContext, useEffect, useState } from 'react';
import { FieldsValidationException } from '../app/shared/infrastructure/exceptions/FieldsValidationException';
import { ForbiddenException } from '../app/shared/infrastructure/exceptions/ForbiddenException';
import SurgeonTeamController from '../app/pavilion-reservation/infrastructure/controllers/SurgeonTeamController';
import { AuthContext } from '../context/AuthContext';
const useProceduresPavilions = () => {
    const [loading, setLoading] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [errorFields, setErrorFields] = useState({});
    const [errorMessage, setErrorMessage] = useState(null);
    const [surgeonTeam, setSurgeonTeam] = useState(null);
    const { auth } = useContext(AuthContext);

    useEffect(() => {
        const getSurgeonTeams = async () => {
            setLoading(true);
            setErrorMessage(null);
            const _surgeonTeam = await SurgeonTeamController.getSurgeonTeam(
                auth.id
            );
            if (_surgeonTeam instanceof FieldsValidationException) {
                setHasError(true);
                setErrorFields(_surgeonTeam.data);
                setErrorMessage('Error de campos');
                setLoading(false);
            }

            if (_surgeonTeam instanceof ForbiddenException) {
                setHasError(true);
                setErrorFields({
                    email: [_surgeonTeam.message],
                });
                setErrorMessage(_surgeonTeam.message);
                setLoading(false);
            }
            if (_surgeonTeam instanceof Array) {
                setSurgeonTeam(_surgeonTeam);
            }
        };

        getSurgeonTeams();
    }, []);

    return {
        surgeonTeam,
        loading,
        hasError,
        setHasError,
        errorFields,
        errorMessage,
    };
};

export default useProceduresPavilions;
