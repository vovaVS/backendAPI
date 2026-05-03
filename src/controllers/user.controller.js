import { RegisterUser } from "../services/user.services";
export const RegisterUserController = async (req, res) => {
    const reg = await RegisterUser();
    console.log("RegisterUserController", reg);
    return res.status(200).json({ content: reg });
};
export const AuthUserController = async (req, res) => {
};
export const LoginUserController = async (req, res) => {
};
