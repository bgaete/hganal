import React, { useState } from 'react';
import { ServiceAdmin, ServiceAssistant } from '../services/Service';
const useAssistantSurgeon = () => {
    const [loadingSurgeons, setLoadingSurgeons] = useState(false);
    const [surgeons, setSurgeons] = useState([]);
    const [optionSurgeons, setOptionSurgeons] = useState([]);
    const getSurgeons = async (assistant_id) => {
        setLoadingSurgeons(true);
        await fetch(ServiceAssistant.SURGEONS, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id_assistant: assistant_id }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    const option = [];
                    setSurgeons(data.data.surgeons);
                    setLoadingSurgeons(false);
                    data.data.surgeons.map((item) => {
                        option.push({
                            value: item.id,
                            label:
                                item.id_number +
                                '  |  ' +
                                (() => {
                                    const firstNameParts = (item.first_name || '').trim().split(/\s+/);
                                    return firstNameParts.length === 1
                                      ? [item.first_name, item.last_name, item.second_last_name].filter(Boolean).join(' ')
                                      : item.first_name;
                                })()
                        });
                    });
                    setOptionSurgeons(option);
                }
            });
    };

    return {
        surgeons,
        optionSurgeons,
        loadingSurgeons,
        setOptionSurgeons,
        getSurgeons,
    };
};

export default useAssistantSurgeon;
