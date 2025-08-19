export interface UseFetchHeaderInterface {
    'Content-Type'?: string;
}

export interface GeneralFetchOptionInterface {
    url: string;
    method: string;
    token?: string;
    mode?: string | null;
    cache?: string | null;
    body?: any;
    params?: object;
    headers?: UseFetchHeaderInterface;
}
