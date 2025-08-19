import { ApiResponseInterface } from './ApiResponseInterface';

export interface UseFetchEventsInterface {
    onSuccess: (response: ApiResponseInterface) => void;
    onInfo: (response: ApiResponseInterface) => void;
    onError: (response: ApiResponseInterface) => void;
    onWarning: (response: ApiResponseInterface) => void;
    onFieldsValidation: (response: ApiResponseInterface) => void;
    onRedirection: (response: ApiResponseInterface) => void;
}
