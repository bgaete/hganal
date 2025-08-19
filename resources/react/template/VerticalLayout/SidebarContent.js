import PropTypes from 'prop-types';
import React, { useContext, useEffect, useRef } from 'react';
import SimpleBar from 'simplebar-react';
import MetisMenu from 'metismenujs';
import { Link, useLocation } from 'react-router-dom';
import { SHARED_ROUTES } from '../../routes/SharedRoutes';
import { ADMIN_ROUTES } from '../../routes/AdminRoutes';
import { AuthContext } from '../../context/AuthContext';
import { UserType } from '../../app/shared/domain/enums/UserType';
import { ServiceAdmin , ServicePavilionReservationRequest } from '../../services/Service';

const SidebarContent = () => {
    const { auth } = useContext(AuthContext);
    const location = useLocation();
    const ref = useRef();

    const can = (permission) => auth.permissions?.includes(permission);

    const scrollElement = (item) => {
        if (item) {
            const currentPosition = item.offsetTop;
            if (currentPosition > window.innerHeight) {
                ref.current.getScrollElement().scrollTop = currentPosition - 300;
            }
        }
    };

    const activateParentDropdown = (item) => {
        item.classList.add('active');
        const parent = item.parentElement;

        if (parent) {
            const parent2El = parent.childNodes[1];
            if (parent2El && parent2El.id !== 'side-menu') {
                parent2El.classList.add('mm-show');
            }

            parent.classList.add('mm-active');
            const parent2 = parent.parentElement;

            if (parent2) {
                parent2.classList.add('mm-show');
                const parent3 = parent2.parentElement;

                if (parent3) {
                    parent3.classList.add('mm-active');
                    parent3.childNodes[0].classList.add('mm-active');
                    const parent4 = parent3.parentElement;
                    
                    if (parent4) {
                        parent4.classList.add('mm-show');
                        const parent5 = parent4.parentElement;
                        if (parent5) {
                            parent5.classList.add('mm-show');
                            parent5.childNodes[0].classList.add('mm-active');
                        }
                    }
                }
            }
            scrollElement(item);
        }
    };

    useEffect(() => {
        const initMenu = () => {
            new MetisMenu('#side-menu');
            const ul = document.getElementById('side-menu');
            const items = ul.getElementsByTagName('a');
            const matchingMenuItem = Array.from(items).find(item => location.pathname === item.pathname);
            
            if (matchingMenuItem) {
                activateParentDropdown(matchingMenuItem);
            }
        };
        initMenu();
    }, [location.pathname]);

    useEffect(() => {
        ref.current?.recalculate();
    }, []);

    const exportExcel = () => {
        window.open(
            `${ServicePavilionReservationRequest.EXPORT_EXCEL}`,
            '_blank'
        );
    }

    const renderMenuItem = (route, icon) => (
        <li>
            <Link to={route.path} className="">
                <i className={`bx ${icon}`} />
                <span>{route.title}</span>
            </Link>
        </li>
    );

    const renderLink = (route, title, icon) => (
        <li>
            <a href={route.path} className="">
                <i className={`bx ${icon}`} />
                <span>{title}</span>
            </a>
        </li>
    );

    const renderSubMenu = (title, icon, children) => (
        <li>
            <a className="has-arrow" aria-expanded="false">
                <i className={`bx ${icon}`} />
                <span>{title}</span>
            </a>
            <ul>{children}</ul>
        </li>
    );

    const renderSurgeonMenu = () => (
        <>
            <li className="menu-title">Gestión</li>
            {renderMenuItem(SHARED_ROUTES.PAVILION_REQUEST, "bx-calendar")}
            {renderMenuItem(SHARED_ROUTES.PAVILION_BUDGET, "bx-dollar-circle")}
        </>
    );

    const renderAssistantMenu = () => (
        <>
            <li className="menu-title">Gestión</li>
            {can('assistant.pavilion-reservation') && 
                renderMenuItem(SHARED_ROUTES.PAVILION_REQUEST, "bx-calendar")}
            {can('assistant.pavilion-budget') && 
                renderMenuItem(SHARED_ROUTES.PAVILION_BUDGET, "bx-dollar-circle")}
            {can('assistant.quick-scheduling') && 
                renderMenuItem(SHARED_ROUTES.QUICK_SCHEDULING, "bx-calendar")}
        </>
    );

    const renderAdminPavilionSubMenu = () => {
        const hasPermissions = can('admin.pavilion-reservations.accept') ||
            can('admin.pavilions.index') ||
            can('admin.pavilion-table.getByDay') ||
            can('admin.pavilion-table.getByWeek') ||
            can('admin.pavilion-table.getByMonth') ||
            can('admin.holiday_calendars.index');

        if (!hasPermissions) return null;

        return renderSubMenu("Pabellones", "bx-health",
            <>
                {(can('admin.pavilion-table.getByWeek') ||
                    can('admin.pavilion-table.getByMonth') ||
                    can('admin.pavilion-table.getByDay')) &&
                    renderMenuItem(ADMIN_ROUTES.PAVILION_TABLE, "bx-calendar-event")}
                
                {can('admin.pavilion-table.show') &&
                    renderMenuItem(ADMIN_ROUTES.SURGICAL_TABLE, "bx-calendar-event")}
                
                {can('admin.holiday_calendars.index') &&
                    renderMenuItem(ADMIN_ROUTES.HOLIDAY_CALENDAR, "bx-calendar-x")}
                
                {can('admin.pavilions.index') && (
                    <>
                        {renderMenuItem(ADMIN_ROUTES.CLINICS, "bx-clinic")}
                        {renderMenuItem(ADMIN_ROUTES.PAVILIONS, "bx-clinic")}
                    </>
                )}
            </>
        );
    };

    const renderAdminPatientsSubMenu = () => {
        const hasPermissions = can('admin.patient-reception.index') ||
            can('admin.patients.index');

        if (!hasPermissions) return null;

        return renderSubMenu("Pacientes", "bxs-user-detail",
            <>
                {can('admin.patient-reception.index') &&
                    renderMenuItem(ADMIN_ROUTES.PATIENT_RECEPTION, "bx-home-circle")}
                
                {can('admin.patients.index') &&
                    renderMenuItem(ADMIN_ROUTES.PATIENTS, "bx-group")}
            </>
        );
    };

    const renderAdminUsersSubMenu = () => {
        const hasPermissions = can('admin.surgeons.index') ||
            can('admin.assistants.index') ||
            can('admin.admins.index');

        if (!hasPermissions) return null;

        return renderSubMenu("Usuarios", "bx-group",
            <>
                {can('admin.surgeons.index') &&
                    renderMenuItem(ADMIN_ROUTES.SURGEONS, "bx-group")}
                
                {can('admin.assistants.index') &&
                    renderMenuItem(ADMIN_ROUTES.ASSISTANTS, "bx-group")}
                
                {can('admin.admins.index') &&
                    renderMenuItem(ADMIN_ROUTES.ADMINS, "bx-group")}
                
                {can('admin.roles.index') &&
                    renderMenuItem(ADMIN_ROUTES.ROLE, "bx-group")}
            </>
        );
    };

    const renderAdminSettingsSubMenu = () => {
        const hasPermissions = can('admin.settings.index') ||
            can('admin.pavilion-budget.index');

        if (!hasPermissions) return null;

        return renderSubMenu("Configuraciones", "bxs-wrench",
            <>
                {can('admin.settings.index') &&
                    renderMenuItem(ADMIN_ROUTES.SETTING, "")}
                
                {can('admin.setting-pavilion-request-allowed-months.index') &&
                    renderMenuItem(ADMIN_ROUTES.SETTING_PAVILION_REQUEST_ALLOWED_MONTHS, "")}
            </>
        );
    };

    const renderAdminRequestsSubMenu = () => {
        const hasPermissions = can('admin.pavilion-reservations.index') ||
            can('admin.pavilion-budget.index') ||
            can('admin.pavilion-requests.index');

        if (!hasPermissions) return null;

        return renderSubMenu("Solicitudes", "bx-calendar-event",
            <>
                {can('admin.pavilion-reservation-request.index') &&
                    renderMenuItem(ADMIN_ROUTES.PAVILION_RESERVATION_REQUEST, "bx-calendar-event")}
                
                {can('admin.pavilion-reservations.index') &&
                    renderMenuItem(ADMIN_ROUTES.PAVILION_REQUEST, "bx-calendar-event")}
                
                {can('admin.pavilion-budget.index') &&
                    renderMenuItem(ADMIN_ROUTES.PAVILION_BUDGET, "bx-dollar-circle")}

                {can('admin.pavilion-reservation-request.index') && (
                    <li>
                        <a onClick={exportExcel} className="">
                            <i className="fa fa-file-excel" />
                            <span>Exportar Presupuestos</span>
                        </a>
                    </li>
                )}
            </>
        );
    };

    const renderAdminMenu = () => (
        <>
            <li className="menu-title">Administración</li>
            {renderAdminRequestsSubMenu()}
            {renderAdminPavilionSubMenu()}
            {renderAdminPatientsSubMenu()}
            {renderAdminUsersSubMenu()}
            
            {can('admin.pavilion_reservation_to_confirmation.index') &&
                renderMenuItem(
                    ADMIN_ROUTES.PAVILION_RESERVATION_TO_CONFIRMATION,
                    "bx-check-square"
                )}
            
            {can('admin.patient-roster.index') &&
                renderMenuItem(ADMIN_ROUTES.PATIENT_ROSTER, "bx-table")}
            
            {can('admin.postoperatives.index') &&
                renderMenuItem(ADMIN_ROUTES.POSTOPERATIVE, "bx-bed")}
            
            {can('admin.procedures.index') &&
                renderMenuItem(ADMIN_ROUTES.PROCEDURE, "bx-first-aid")}
            
            {can('admin.supplies.index') &&
                renderMenuItem(ADMIN_ROUTES.SUPPLY, "bx-list-ul")}
            
            {renderAdminSettingsSubMenu()}
        </>
    );

    return (
        <SimpleBar className="h-100" ref={ref}>
            <div id="sidebar-menu">
                <ul className="metismenu list-unstyled" id="side-menu">
                    <li className="menu-title">Menu</li>
                    {renderMenuItem(SHARED_ROUTES.DASHBOARD, "bx-home-circle")}
                    
                    {auth.userType === UserType.Surgeon && renderSurgeonMenu()}
                    {auth.userType === UserType.Assistant && renderAssistantMenu()}
                    {auth.userType === UserType.Admin && renderAdminMenu()}
                </ul>
            </div>
        </SimpleBar>
    );
};

SidebarContent.propTypes = {
    t: PropTypes.any,
};

export default SidebarContent;