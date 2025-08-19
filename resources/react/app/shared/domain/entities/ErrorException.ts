export class ErrorException {
    title: string;
    message: string;
    data?: any;

    constructor(message: string) {
        this.message = message;
        this.title = 'Error';
        this.data = null;
    }
}
