import React, { useContext, useEffect } from 'react';
import DefaultContainer from '../../components/default/DefaultContainer';
import { AuthContext } from '../../context/AuthContext';
import AdminDashboard from './AdminDashboard';
import SurgeonDashboard from './SurgeonDashboard';

const Dashboard = () => {
    const { auth } = useContext(AuthContext);
    useEffect(() => {
        console.log(auth, 213213);
    }, [auth]);
    return (
        <DefaultContainer title="Dashboard" breadcrumbItem="Dashboard">
            {auth && auth.userType === 'admin' ? (
                <AdminDashboard />
            ) : auth && auth.userType === 'surgeon' ? (
                <SurgeonDashboard surgeon_id={auth.id} />
            ) : auth.surgeonSelected ? (
                <SurgeonDashboard surgeon_id={auth.surgeonSelected.id} />
            ) : null}
        </DefaultContainer>
    );
};

export default Dashboard;
