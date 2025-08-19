import PropTypes from 'prop-types';
import React from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';

//i18n
import SidebarContent from './SidebarContent';

import { Link } from 'react-router-dom';

import logoLight from '../../assets/images/logos/logo-light.svg';
import logoLightFull from '../../assets/images/logos/logo-light-full.svg';
import logoDark from '../../assets/images/logos/logo-dark.svg';
import logoDarkFull from '../../assets/images/logos/logo-dark-full.svg';

const Sidebar = (props) => {
    return (
        <React.Fragment>
            <div className="vertical-menu">
                <div className="navbar-brand-box">
                    <Link to="/" className="logo logo-dark">
                        <span className="logo-sm">
                            <img src={logoDark} alt="" height="40" />
                        </span>
                        <span className="logo-lg">
                            <img src={logoDarkFull} alt="" height="40" />
                        </span>
                    </Link>

                    <Link to="/" className="logo logo-light">
                        <span className="logo-sm">
                            <img src={logoLight} alt="" height="40" />
                        </span>
                        <span className="logo-lg">
                            <img src={logoLightFull} alt="" height="40" />
                        </span>
                    </Link>
                </div>
                <div data-simplebar className="h-100">
                    {props.type !== 'condensed' ? (
                        <SidebarContent />
                    ) : (
                        <SidebarContent />
                    )}
                </div>
                <div className="sidebar-background"></div>
            </div>
        </React.Fragment>
    );
};

Sidebar.propTypes = {
    type: PropTypes.string,
};

const mapStatetoProps = (state) => {
    return {
        layout: state.Layout,
    };
};
export default connect(mapStatetoProps, {})(withRouter(Sidebar));
