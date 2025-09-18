export class Result<T> {
    ok: boolean = false;
    data?: T | null;
    message: string = "";

    constructor(ok: boolean, message: string = "") {
        this.ok = ok;
        this.message = message;
    }

    static ok<T>(data: T): Result<T> { return { ok: true, data: data, message: "" }; }

    static fail<T>(message: string): Result<T> { return { ok: false, data: null, message }; }
}

class Response {
    ok: boolean = false;
    message: string = "";

    constructor(ok: boolean, message: string = "") {
        this.ok = ok;
        this.message = message;
    }

    static ok(): Response { return new Response(true); }

    static fail(message: string): Response { return new Response(false, message); }
}