import React, { useContext, useEffect, useState } from 'react';
import { FieldsValidationException } from '../app/shared/infrastructure/exceptions/FieldsValidationException';
import { ForbiddenException } from '../app/shared/infrastructure/exceptions/ForbiddenException';
import ProcedureController from '../app/pavilion-reservation/infrastructure/controllers/ProcedureController';
import { RoomEntity } from '../app/pavilion-reservation/domain/entities/RoomEntity';
const useRooms = () => {
    const [loading, setLoading] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [errorFields, setErrorFields] = useState({});
    const [errorMessage, setErrorMessage] = useState(null);
    const [room, setRoom] = useState(null);

    useEffect(() => {
        const getRooms = async () => {
            setLoading(true);
            setErrorMessage(null);

            const _room = await ProcedureController.getRooms();
            if (_room instanceof FieldsValidationException) {
                setHasError(true);
                setErrorFields(_room.data);
                setErrorMessage('Error de campos');
                setLoading(false);
            }

            if (_room instanceof ForbiddenException) {
                setHasError(true);
                setErrorFields({
                    email: [_room.message],
                });
                setErrorMessage(_room.message);
                setLoading(false);
            }

            if (_room instanceof Array) {
                setRoom(_room);
            }
        };
        getRooms();
    }, []);

    return {
        room,
        loading,
        hasError,
        setHasError,
        errorFields,
        errorMessage,
    };
};

export default useRooms;
