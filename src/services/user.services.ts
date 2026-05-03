import {prisma} from "../lib/prisma.js";
import jwt from 'jsonwebtoken';

export const RegisterUser = async (login: string, email: string, password: string) => {
    const checkResponseUser = await prisma.users.findMany({where: {email: email}})

    if (checkResponseUser[0] === undefined) {
        const createUser = await prisma.users.create({data: {email: email, login: login, password: password}});

        const accessToken = jwt.sign({id: createUser.id}, 'xxxx-xxxxHFT5345FGG.RGER4hghty', {expiresIn: '120s'});
        const refreshToken = jwt.sign({id: createUser.id}, 'xxxx-xxxxHFT5345FGG.RGER4hghty', {expiresIn: '30 days'});
        return {accessToken: accessToken, refreshToken: refreshToken};
    }
    return null;
};

export const AuthUser = async (email: string, password: string) => {
    try
    {
        const createUser = await prisma.users.findFirst({where: {email: email, password: password}});
        if (createUser) {
            const accessToken = jwt.sign({id: createUser.id}, 'xxxx-xxxxHFT5345FGG.RGER4hghty', {expiresIn: '120s'});
            const refreshToken = jwt.sign({id: createUser.id}, 'xxxx-xxxxHFT5345FGG.RGER4hghty', {expiresIn: '30 days'});
            return {accessToken: accessToken, refreshToken: refreshToken};
        }
        return null;
    }
    catch (error) {}
}

export const GetLogin = async (id_user: number) => {
    try
    {
        return prisma.users.findFirst({where: {id: id_user}, select: {login: true}});
    }
    catch (error) {}

}