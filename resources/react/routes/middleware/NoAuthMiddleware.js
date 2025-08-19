import React, { useContext, useEffect, useState } from 'react';
import { Redirect, Route, useHistory, withRouter } from 'react-router-dom';
import { APP_CONFIG } from '../../config';
import { AuthContext } from '../../context/AuthContext';

const NoAuthMiddleware = ({
    path: path,
    component: Component,
    layout: Layout,
    title,
}) => {
    document.title = `${APP_CONFIG.APP_NAME} - ${title}`;

    let history = useHistory();

    const { auth } = useContext(AuthContext);
    const [load, setLoad] = useState(false);

    useEffect(() => {
        setLoad(true);
    }, []);

    return load ? (
        <Route
            path={path}
            render={(props) => {
                if (auth && !window.location.href.includes('pre-inscription')) {
                    history.push('/');
                    // return (<Redirect to={{
                    //     pathname: INTRANET_ROUTES.DASHBOARD.path,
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

export default NoAuthMiddleware;
