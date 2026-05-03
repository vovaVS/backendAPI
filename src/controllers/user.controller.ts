import {RequestHandler} from "express";
import {AuthUser, GetLogin, RegisterUser} from "../services/user.services.ts";
import UserData from "../intefrace/user.interface.ts";
import jwt from "jsonwebtoken";
import {errorMessage, isvalidEmail, isvalidLogin, isvalidPassword} from "../utils/validator.util.ts";
import {JwtPayload} from "../intefrace/jwt.interface.ts";

export const RegisterUserController: RequestHandler = async (req, res) => {
    const userData: UserData = req.body;
    errorMessage.length = 0;
    try
    {
        isvalidLogin(userData.login);
        isvalidEmail(userData.email);
        isvalidPassword(userData.password);

        if(errorMessage.length > 0){
            errorMessage.forEach((error) => {
                return res.status(200).json(error);
            })
            return;
        }
        const response = await RegisterUser(userData.login, userData.email, userData.password)
        return response!==null ? res.status(200).json({user: response}) :
            res.status(200).json({error: {email: "Пользователь с таким email уже существует"}});
    }
    catch(err) {
        console.log(`RegisterUser: ${err}`)
    }
}

export const AuthUserController: RequestHandler = async (req, res) => {
    const userData: UserData  = req.body;
    try {
        const response = await AuthUser(userData.email, userData.password);
       return response !== null ? res.status(200).json({user: response}) : res.status(200).json({error: "Неверный логин или пароль"});
    }
    catch(err) {console.log(`AuthUser: ${err}`)}
}

export const GetLoginUserController: RequestHandler = async (req, res) => {
    const id_user =  (req as any).user.id;

    try {
        const response = await GetLogin(parseInt(id_user));
        return res.status(200).json({user: response})
    }
    catch (err) {console.log(`GetLogin: ${err}`)}
}

export const refresh: RequestHandler = async (req, res) => {
    const {refresh} = req.body;
    const verify = jwt.verify(refresh,'xxxx-xxxxHFT5345FGG.RGER4hghty') as JwtPayload;

    if(verify){
        const accessToken = jwt.sign({id: verify.id}, 'xxxx-xxxxHFT5345FGG.RGER4hghty', {expiresIn: '120s'}) ;
        return res.status(200).json({token: accessToken});
    }
    return null;
}