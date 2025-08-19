import React from 'react';
import { useParams } from 'react-router-dom';
import ChangePasswordRecoveryForm from './ChangePasswordRecoveryForm';
import AuthLayout from '../components/AuthLayout';

const RecoveryPassword = () => {
    const { token } = useParams();

    return (
        <AuthLayout>
            <ChangePasswordRecoveryForm token={token} />
        </AuthLayout>
    );
};

export default RecoveryPassword;
