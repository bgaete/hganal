import moment from 'moment';

export const formatMoney = (number) => {
    return '$' + new Intl.NumberFormat('de-DE').format(number);
};

export const dateFormat = (date, separator = '/') => {
    var dd = String(date.getDate()).padStart(2, '0');
    var mm = String(date.getMonth() + 1).padStart(2, '0'); //January is 0!
    var yyyy = date.getFullYear();
    return yyyy + separator + mm + separator + dd;
};

export const getFormData = (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
        if (data[key] instanceof Date) {
            let date = moment(data[key]).format('YYYY-MM-DD');

            if (key === 'date_admission') {
                date = moment(data[key]).format('YYYY-MM-DD HH:mm');
            }
            if (date !== 'Invalid date') {
                formData.append(key, date);
            }
        } else {
            if (data[key] instanceof File) {
                formData.append(key, data[key]);
            } else if (
                Array.isArray(data[key]) ||
                data[key] instanceof Object
            ) {
                if (Array.isArray(data[key])) {
                    if (data[key][0] instanceof File) {
                        data[key].forEach((item) => {
                            formData.append(key + '[]', item);
                        });
                    } else {
                        formData.append(key, JSON.stringify(data[key]));
                    }
                } else {
                    formData.append(key, JSON.stringify(data[key]));
                }
            } else {
                formData.append(key, data[key]);
            }
        }
    });
    return formData;
};
