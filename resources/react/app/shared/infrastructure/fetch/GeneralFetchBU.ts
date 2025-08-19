// import {GeneralFetchOptionInterface} from "../../domain/interfaces/GeneralFetchOptionInterface";
// import {ApiResponseInterface} from "../../domain/interfaces/ApiResponseInterface";
//
//
// import {LOCAL_STORAGE_ENCRYPT} from '../../../../config';
//
// const URL_BASE = 'http://127.0.0.1:8000';
// const API_PATH = 'api';
// const API_VERSION = 'v1';
//
// export class GeneralFetchBU {
//     options: GeneralFetchOptionInterface;
//
//     constructor(options: GeneralFetchOptionInterface) {
//         options.url =
//             URL_BASE + '/' + API_PATH + '/' + API_VERSION + '/' + options.url;
//         options.url = this.paramUrl(options.params, options.url)
//         this.options = options;
//     }
//
//     paramUrl(params: object, url: string) {
//         Object.keys(params)
//             .forEach((item, key) => {
//                 if (key === 0) {
//                     url += '?';
//                 } else {
//                     url += '&';
//                 }
//                 url += item + '=' + params[item]
//             });
//         return url
//     }
//
//     async useFetch() : Promise<string|void>{
//         try {
//             let apiToken: string | null = '';
//
//             if (typeof window !== 'undefined') {
//                 apiToken = localStorage.getItem('AUTH_TOKEN');
//             }
//
//             const headers = {
//                 ...this.options.headers,
//                 Authorization: 'Bearer ' + apiToken,
//             };
//
//
//             const response = await fetch(this.options.url, {
//                 method: this.options.method,
//                 headers: new Headers(headers),
//                 body: this.options.body ? this.options.body : null,
//             });
//
//             if (response.status == 401) {
//
//                 // LÓGICA DE LOGOUT LOCAL
//                 // localStorage.removeItem(LOCAL_STORAGE_ENCRYPT.AUTH);
//
//                 let error: ApiResponseInterface = {
//                     status: 'Error',
//                     title: 'Error',
//                     message: 'Unauthorized',
//                 };
//                 return Promise.reject(error);
//             }
//
//             if (response.status >= 200 && response.status <= 299) {
//                 let responseJson = await response.json();
//                 let status = responseJson.status;
//
//                 if (status === 'success') {
//                     return responseJson;
//                 } else {
//                     return Promise.reject(responseJson);
//                 }
//             }
//
//             let error: ApiResponseInterface = {
//                 status: 'Error',
//                 title: 'Error',
//                 message: response.statusText,
//             };
//             return Promise.reject(error);
//         } catch (exception) {
//             let error: ApiResponseInterface = {
//                 status: 'Error',
//                 title: 'Error',
//                 message: 'Connection Error ',
//             };
//             return Promise.reject(error);
//         }
//     }
// }
