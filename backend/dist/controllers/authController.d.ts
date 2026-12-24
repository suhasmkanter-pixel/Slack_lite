import type { Request, Response } from 'express';
interface RegisterBody {
    email?: string;
    password?: string;
    username?: string;
}
interface LoginBody {
    email?: string;
    password?: string;
}
export declare function Register(req: Request<{}, {}, RegisterBody>, res: Response): Promise<void>;
export declare function Login(req: Request<{}, {}, LoginBody>, res: Response): Promise<void>;
export {};
//# sourceMappingURL=authController.d.ts.map