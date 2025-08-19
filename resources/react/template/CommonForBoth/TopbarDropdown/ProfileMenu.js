import React, { useState, useEffect, useContext } from 'react';
import PropTypes from 'prop-types';
import {
    Dropdown,
    DropdownToggle,
    DropdownMenu,
    DropdownItem,
} from 'reactstrap';

// Redux
import { connect } from 'react-redux';
import { withRouter, Link } from 'react-router-dom';

// users
import defaultUserAvatar from '../../../assets/images/default-user.png';
import { AuthContext } from '../../../context/AuthContext';
import { ModalSelectionSurgeonContext } from '../../../context/ModalSelectionSurgeonContext';

const ProfileMenu = (props) => {
    const { auth, logout } = useContext(AuthContext);
    const { showModalSurgeonSelection } = useContext(
        ModalSelectionSurgeonContext
    );
    // Declare a new state variable, which we'll call "menu"
    const [menu, setMenu] = useState(false);

    function formatFullName({ first_name, last_name, second_last_name }) {
        const firstName = first_name?.trim() || '';
        const lastName = last_name?.trim() || '';
        const secondLastName = second_last_name?.trim() || '';

        let parts = firstName.split(/\s+/);

        // Si el last_name no está dentro de first_name, lo agregamos
        if (lastName && !parts.includes(lastName)) {
            parts.push(lastName);
        }

        // Si el second_last_name no está dentro de first_name, lo agregamos
        if (secondLastName && !parts.includes(secondLastName)) {
            parts.push(secondLastName);
        }

        return parts.join(' ').trim();
    }

    const [username, setusername] = useState(auth ? formatFullName(auth) : '');

    useEffect(() => {
        if (localStorage.getItem('authUser')) {
            if (process.env.REACT_APP_DEFAULTAUTH === 'firebase') {
                const obj = JSON.parse(localStorage.getItem('authUser'));
                setusername(obj.displayName);
            } else if (
                process.env.REACT_APP_DEFAULTAUTH === 'fake' ||
                process.env.REACT_APP_DEFAULTAUTH === 'jwt'
            ) {
                const obj = JSON.parse(localStorage.getItem('authUser'));
                setusername(obj.username);
            }
        }
    }, [props.success]);

    return (
        <React.Fragment>
            <Dropdown
                isOpen={menu}
                toggle={() => setMenu(!menu)}
                className="d-inline-block"
            >
                <DropdownToggle
                    className="btn header-item "
                    id="page-header-user-dropdown"
                    tag="button"
                >
                    <img
                        className="rounded-circle header-profile-user"
                        src={defaultUserAvatar}
                        alt="Header Avatar"
                    />
                    <span className="d-none d-xl-inline-block ms-2 me-1">
                        {username}
                    </span>
                    <i className="mdi mdi-chevron-down d-none d-xl-inline-block" />
                </DropdownToggle>
                <DropdownMenu className="dropdown-menu-end">
                    <DropdownItem tag="a" href="/profile">
                        {' '}
                        <i className="bx bx-user font-size-16 align-middle me-1" />
                        Mi Perfil
                    </DropdownItem>
                    {auth && auth.userType === 'assistant' ? (
                        <>
                            <DropdownItem tag="a" href="/profile/surgeon">
                                {' '}
                                <i className="bx bx-user font-size-16 align-middle me-1" />
                                Perfil Cirujano
                            </DropdownItem>
                            <DropdownItem
                                onClick={() => showModalSurgeonSelection()}
                            >
                                <i className="bx bx-wallet font-size-16 align-middle me-1" />
                                Seleccionar Medico
                            </DropdownItem>
                        </>
                    ) : null}

                    <div className="dropdown-divider" />
                    <button className="dropdown-item" onClick={logout}>
                        <i className="bx bx-power-off font-size-16 align-middle me-1 text-danger" />
                        Salir
                    </button>
                </DropdownMenu>
            </Dropdown>
        </React.Fragment>
    );
};

ProfileMenu.propTypes = {
    success: PropTypes.any,
    t: PropTypes.any,
};

const mapStatetoProps = (state) => {
    const { error, success } = state.Profile;
    return { error, success };
};

// export default withRouter(
//   connect(mapStatetoProps, {})(ProfileMenu)
// )

export default ProfileMenu;
