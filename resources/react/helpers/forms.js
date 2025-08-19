import toastr from 'toastr';

export const setInputError = (input, message, formId = null) => {
    try {
        const element = formId
            ? document.getElementById(formId + '-' + input)
            : document.getElementById(input);
        let formGroup = element.parentElement;
        if (formGroup.className === 'react-datepicker__input-container') {
            formGroup = formGroup.parentElement;
        }
        if (formGroup.className === 'react-datepicker-wrapper') {
            formGroup.classList.add('is-invalid');
            formGroup = formGroup.parentElement;
        }
        element.classList.add('is-invalid');
        formGroup.querySelector('.invalid-feedback').innerHTML = message;
    } catch (e) { }
};

export const setCleanInputError = (e) => {
    try {
        const element = document.getElementById(e.target.id);
        const formGroup = element.parentElement;
        element.classList.remove('is-invalid');
        formGroup.querySelector('.invalid-feedback').innerHTML = '';
    } catch (e) { }
};

export const formatMoney = (number) => {
    return '$' + new Intl.NumberFormat('de-DE').format(number);
};

export const formValidator = (data) => {
    let requestFormValidator = { isValid: true, errors: [] };

    data.forEach((item) => {
        if ('rules' in item && item.rules) {
            item.rules.forEach((rule) => {
                if ('required' in rule) {
                    if (!item.value || String(item.value).trim() === '') {
                        requestFormValidator.isValid = false;
                        requestFormValidator.errors.push({
                            key: item.key,
                            message: rule.required ?? 'El dato es requerido',
                        });
                    }
                }

                if ('number' in rule) {
                    let reg = new RegExp('^[0-9]*$');
                    if (reg.test(item.value) === false) {
                        requestFormValidator.isValid = false;
                        requestFormValidator.errors.push({
                            key: item.key,
                            message:
                                rule.required ?? 'El dato debe ser numérico',
                        });
                    }
                }
            });
        }
    });

    return requestFormValidator;
};
