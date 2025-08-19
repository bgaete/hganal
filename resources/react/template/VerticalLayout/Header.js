import PropTypes from 'prop-types';
import React, { useContext, useState } from 'react';

import { connect } from 'react-redux';
import { Row, Col, DropdownItem } from 'reactstrap';
import { Link } from 'react-router-dom';

// Reactstrap
import { Dropdown, DropdownToggle, DropdownMenu } from 'reactstrap';

// Import menuDropdown
import NotificationDropdown from '../CommonForBoth/TopbarDropdown/NotificationDropdown';
import ProfileMenu from '../CommonForBoth/TopbarDropdown/ProfileMenu';

// import images"

import logoLight from '../../assets/images/logos/logo-light.svg';
import logoLightFull from '../../assets/images/logos/logo-light-full.svg';
import logoDark from '../../assets/images/logos/logo-dark.svg';
import logoDarkFull from '../../assets/images/logos/logo-dark-full.svg';

//i18n

// Redux Store
import {
    showRightSidebarAction,
    toggleLeftmenu,
    changeSidebarType,
} from '../store/actions';
import { AuthContext } from '../../context/AuthContext';

const Header = (props) => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const { auth } = useContext(AuthContext);

    const [position, setPosition] = useState();
    const [open, setOpen] = useState(false);

    const toggleTopDrawer = () => {
        setPosition('right');
        setOpen(!open);
    };

    const onDrawerClose = () => {
        setOpen(false);
    };

    function toggleFullscreen() {
        if (
            !document.fullscreenElement &&
            /* alternative standard method */ !document.mozFullScreenElement &&
            !document.webkitFullscreenElement
        ) {
            // current working methods
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen();
            } else if (document.documentElement.mozRequestFullScreen) {
                document.documentElement.mozRequestFullScreen();
            } else if (document.documentElement.webkitRequestFullscreen) {
                document.documentElement.webkitRequestFullscreen(
                    Element.ALLOW_KEYBOARD_INPUT
                );
            }
        } else {
            if (document.cancelFullScreen) {
                document.cancelFullScreen();
            } else if (document.mozCancelFullScreen) {
                document.mozCancelFullScreen();
            } else if (document.webkitCancelFullScreen) {
                document.webkitCancelFullScreen();
            }
        }
    }

    function tToggle() {
        var body = document.body;
        if (window.screen.width <= 998) {
            body.classList.toggle('sidebar-enable');
        } else {
            body.classList.toggle('vertical-collpsed');
            body.classList.toggle('sidebar-enable');
        }
    }

    return (
        <React.Fragment>
            <header id="page-topbar">
                <div className="navbar-header">
                    <div className="d-flex">
                        <div className="navbar-brand-box d-lg-none d-md-block">
                            <Link to="/" className="logo logo-dark">
                                <span className="logo-sm">
                                    <img src={logoDark} alt="" height="22" />
                                </span>
                            </Link>

                            <Link to="/" className="logo logo-light">
                                <span className="logo-sm">
                                    <img
                                        src={logoDarkFull}
                                        alt=""
                                        height="22"
                                    />
                                </span>
                            </Link>
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                tToggle();
                            }}
                            className="btn btn-sm px-3 font-size-16 header-item "
                            id="vertical-menu-btn"
                        >
                            <i className="fa fa-fw fa-bars" />
                        </button>

                        {auth &&
                        auth.userType === 'assistant' &&
                        auth.surgeonSelected ? (
                            <span className="d-none d-xl-inline-block ms-2 me-1 mt-4 font-size-15">
                                Actualmente tienes seleccionado al{' '}
                                <b>
                                    Dr. {(() => {
                                    const { firstName, lastName, secondLastName } = auth.surgeonSelected;
                                    const firstNameParts = (firstName || '').trim().split(/\s+/);

                                    const fullName = firstNameParts.length === 1
                                        ? [firstName, lastName, secondLastName].filter(Boolean).join(' ')
                                        : firstName;

                                    return <>{fullName}</>;
                                    })()}
                                </b>
                            </span>
                        ) : null}
                    </div>
                    <div className="d-flex">
                        {/*<div className="dropdown d-none d-lg-inline-block ms-1">*/}
                        {/*    <button*/}
                        {/*        type="button"*/}
                        {/*        onClick={() => {*/}
                        {/*            toggleFullscreen();*/}
                        {/*        }}*/}
                        {/*        className="btn header-item noti-icon "*/}
                        {/*        data-toggle="fullscreen"*/}
                        {/*    >*/}
                        {/*        <i className="bx bx-fullscreen" />*/}
                        {/*    </button>*/}
                        {/*</div>*/}

                        <NotificationDropdown />

                        <ProfileMenu />

                        {/*<div*/}
                        {/*  onClick={toggleTopDrawer} disabled={open}*/}
                        {/*  className="dropdown d-inline-block"*/}
                        {/*>*/}
                        {/*  <button*/}
                        {/*    type="button"*/}
                        {/*    className="btn header-item noti-icon right-bar-toggle "*/}
                        {/*  >*/}
                        {/*    <i className="bx bx-cog bx-spin" />*/}
                        {/*  </button>*/}
                        {/*</div>*/}
                    </div>
                </div>
            </header>
        </React.Fragment>
    );
};

Header.propTypes = {
    changeSidebarType: PropTypes.func,
    leftMenu: PropTypes.any,
    leftSideBarType: PropTypes.any,
    showRightSidebar: PropTypes.any,
    showRightSidebarAction: PropTypes.func,
    t: PropTypes.any,
    toggleLeftmenu: PropTypes.func,
};

const mapStatetoProps = (state) => {
    const { layoutType, showRightSidebar, leftMenu, leftSideBarType } =
        state.Layout;
    return { layoutType, showRightSidebar, leftMenu, leftSideBarType };
};

export default connect(mapStatetoProps, {
    showRightSidebarAction,
    toggleLeftmenu,
    changeSidebarType,
})(Header);
