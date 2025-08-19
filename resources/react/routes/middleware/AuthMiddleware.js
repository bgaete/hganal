import React, { useContext, useEffect, useState } from 'react';
import { Redirect, Route, withRouter, useHistory } from 'react-router-dom';
import { APP_CONFIG, LOCAL_STORAGE_ENCRYPT } from '../../config';
import { AuthContext } from '../../context/AuthContext';
import { ServiceAuth } from "../../services/Service";
import useFetch from "../../hooks/helpers/useFetch";

const AuthMiddleware = ({
    path: path,
    component: Component,
    layout: Layout,
    title: title,
}) => {
    document.title = `${APP_CONFIG.APP_NAME} - ${title}`;
    let history = useHistory();
    const { doFetch, response, loading, exception } = useFetch();

    const { auth } = useContext(AuthContext);
    const [load, setLoad] = useState(false);

    useEffect(() => {
        doFetch(
            {
                url: `${ServiceAuth.CHECK_TOKEN}`,
                method: 'get',
            },
            {
                onSuccess: (response) => {

                },
                onError: (error) => {
                    localStorage.removeItem(LOCAL_STORAGE_ENCRYPT.AUTH);
                    localStorage.removeItem(LOCAL_STORAGE_ENCRYPT.AUTH_TOKEN);
                    window.location.href = '/login';
                }
            }
        );
    }, []);

    useEffect(() => {
        setLoad(true);
    }, []);


    return load ? (
        <Route
            path={path}
            render={(props) => {
                if (!auth) {
                    window.location.href = '/login';
                    history.push('/login');
                    // return (<Redirect to={{
                    //     pathname: INTRANET_ROUTES.LOGIN.path,
                    //     state: {from: props.location}
                    // }}/>)
                }
                return (
                    <Layout>
                        <Component {...props} />
                    </Layout>
                );
            }}
        />
    ) : null;
};

export default AuthMiddleware;
