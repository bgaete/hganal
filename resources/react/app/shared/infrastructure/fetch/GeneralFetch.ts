import { GeneralFetchOptionInterface } from '../../domain/interfaces/GeneralFetchOptionInterface';
import { ApiResponseInterface } from '../../domain/interfaces/ApiResponseInterface';

export class GeneralFetch {
    options;

    constructor(options: GeneralFetchOptionInterface) {
        this.options = options;
    }

    async doFetch(): Promise<any | ApiResponseInterface> {
        try {
            const headers = {
                ...this.options.headers,
                Authorization: 'Bearer ' + this.options.token ?? '',
            };
            return await fetch(this.options.url, {
                method: this.options.method,
                headers: new Headers(headers),
                body: this.options.body ? this.options.body : null,
            });
        } catch (exception) {
            let error: ApiResponseInterface = {
                status: 'Error',
                title: 'Error',
                message: 'Connection Error ',
            };
            return Promise.reject(error);
        }
    }
}
