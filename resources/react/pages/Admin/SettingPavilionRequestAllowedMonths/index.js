import React, { useState, useEffect, useContext } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import moment from 'moment';
import { AuthContext } from '../../../context/AuthContext';
import { ServiceSettingPavilionRequestAllowedMonths } from '../../../services/Service';
import toastr from 'toastr';
import SweetAlert from 'sweetalert2';

const SettingPavilionRequestAllowedMonths = () => {

    const { auth } = useContext(AuthContext);

    const [period, setPeriod] = useState([]);
    const [selected, setSelected] = useState([]);
    // const [months, setMonths] = useState([]);


    useEffect(() => {
        getMonths();
        generatePeriod();
    }, []);

    const getMonths = () => {
        fetch(ServiceSettingPavilionRequestAllowedMonths.INDEX)
            .then((response) => response.json())
            .then((data) => {
                // setMonths(data.data.months ?? []);
                setSelected(data.data.months.map((item) => item.month));
            });
    };

    const generatePeriod = () => {
        let list = [];
        for (let i = 0; i <= 11; i++) {
            const date = moment().add(i, 'months');
            list.push(moment(date).format('MM-YYYY'));
        }
        setPeriod(list);
    };

    const onClick = (value) => {
        if (isSelected(value)) {
            remove(value);
        } else {
            add(value);
        }
    }

    const add = (value) => {
        setSelected([...selected, value]);
        fetch(ServiceSettingPavilionRequestAllowedMonths.ADD_MONTH, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + auth.token ?? '',
            },
            body: JSON.stringify({
                month: value,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                getMonths();
                toastr.success('Mes agregado correctamente');
            });
    }

    const remove = (value) => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html: '¿Estas seguro que deseas desactivas el mes seleccionado?',
            icon: 'question',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#34C38F',
            cancelButtonColor: '#F46A6A ',
            confirmButtonText: 'Confirmar',
            cancelButtonText: 'Cancelar',
            reverseButtons: false,
        }).then((result) => {
            if (result.isConfirmed) {
                setSelected(selected.filter((item) => item !== value));
                fetch(ServiceSettingPavilionRequestAllowedMonths.REMOVE_MONTH, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: 'Bearer ' + auth.token ?? '',
                    },
                    body: JSON.stringify({
                        month: value,
                    }),
                })
                    .then((response) => response.json())
                    .then((data) => {
                        getMonths();
                        toastr.success('Mes eliminado correctamente');
                    });
            }
        });

    };


    const isSelected = (value) => {
        return selected.includes(value);
    }

    return (
        <DefaultContainer
            title="Configuraciones"
            breadcrumbItem="Meses permitidos para solicitar pabellones"
            card
        >
            <div className='row'>
                {
                    period.map((value, index) => (
                        <div className="col-md-2" onClick={() => onClick(value)} key={index}>
                            <div className={`card-surgery-selection card border ${isSelected(value) ? 'text-white bg-primary' : ''}`}>
                                <div className="card-body">
                                    <div className="h5 mb-0 card-title text-center">{value}</div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </DefaultContainer>
    );
};

export default SettingPavilionRequestAllowedMonths
