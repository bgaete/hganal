import React, {useEffect} from 'react';
import ReactDOM from 'react-dom';
import {
    BrowserRouter as Router,
    Switch,
    Route,
    Link,
    Redirect,
} from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './template/store';

import toastr from 'toastr';

import AuthProvider from './context/AuthContext';
import { AUTH_ROUTES } from './routes/AuthRoutes';
import { ADMIN_ROUTES } from './routes/AdminRoutes';
import { SHARED_ROUTES } from './routes/SharedRoutes';
import ModalSelectionSurgeonProvider from './context/ModalSelectionSurgeonContext';
import RecoveryPasswordModal from './pages/Auth/modals/RecoveryPasswordModal';
import { PUBLIC_ROUTES } from './routes/PublicRoutes';

const renderRoute = (route, index) => {
    const Middleware = route.middleware;
    return (
        <Middleware
            key={index}
            layout={route.layout}
            path={route.path}
            component={route.component}
            title={route.title}
            exact={route.exact}
        />
    );
};

const Main = () => {
    toastr.options = {
        closeButton: true,
        debug: false,
        newestOnTop: true,
        progressBar: true,
        positionClass: 'toast-bottom-right',
        preventDuplicates: true,
        onclick: null,
        showDuration: '300',
        hideDuration: '1000',
        timeOut: '5000',
        extendedTimeOut: '1000',
        showEasing: 'swing',
        hideEasing: 'linear',
        showMethod: 'fadeIn',
        hideMethod: 'fadeOut',
    };
    useEffect(() => {
        const elements = document.querySelectorAll('*');

        elements.forEach(el => {
            const style = window.getComputedStyle(el);
            const fontSizeValue = style.fontSize;

            // Extrae el número y la unidad de medida
            const match = fontSizeValue.match(/^([0-9.]+)([a-z%]+)$/);
            if (match) {
                const currentValue = parseFloat(match[1]);
                const unit = match[2];

                let increment;

                switch (unit) {
                    case 'px':
                        increment = 1.5;
                        break;
                    case 'em':
                    case 'rem':
                        increment = 0.09375;  // equivalente a 1.5px para base de 16px
                        break;
                    case '%':
                        increment = 9.375;  // equivalente a 1.5px para base de 16px
                        break;
                    case 'pt':
                        increment = 1.13;  // aproximadamente equivalente a 1.5px
                        break;
                    default:
                        increment = 0;
                        break;
                }

                el.style.setProperty('font-size', `${currentValue + increment}${unit}`, 'important');
            }
        });



    }, []);
    return (
        <React.Fragment>
            <Provider store={store}>
                <AuthProvider>
                    <ModalSelectionSurgeonProvider>
                        <RecoveryPasswordModal />

                        <Router>
                            <Switch>
                                {Object.keys(ADMIN_ROUTES).map((key, index) =>
                                    renderRoute(ADMIN_ROUTES[key], index)
                                )}

                                {Object.keys(SHARED_ROUTES).map((key, index) =>
                                    renderRoute(SHARED_ROUTES[key], index)
                                )}

                                {Object.keys(AUTH_ROUTES).map((key, index) =>
                                    renderRoute(AUTH_ROUTES[key], index)
                                )}

                                {Object.keys(PUBLIC_ROUTES).map((key, index) =>
                                    renderRoute(PUBLIC_ROUTES[key], index)
                                )}
                            </Switch>
                        </Router>
                    </ModalSelectionSurgeonProvider>
                </AuthProvider>
            </Provider>
        </React.Fragment>
    );
};

export default Main;

if (document.getElementById('app')) {
    ReactDOM.render(<Main />, document.getElementById('app'));
}
