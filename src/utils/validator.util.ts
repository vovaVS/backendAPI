import validator from 'validator';
import {messageErrors} from "../intefrace/messageErrors.ts";

export let errorMessage: messageErrors[] = [];
const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
const loginRegex = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;


export const isvalidLogin = (login: string): boolean  => {
    if(!RegExp(loginRegex, "g").test(login)) {
        errorMessage.push({error:{login: "Неверный формат логина"}});
        return false;
    }
    return true;
}

export const isvalidEmail = (email: string) : boolean  => {
    if(!validator.isEmail(email)){
        errorMessage.push({error:{email: "Неверный формат почты"}});
        return false;
    }
    return true;
}

export const isvalidPassword = (password: string) :boolean   => {
    if(!RegExp(passwordRegex, "g").test(password)){
        errorMessage.push({error: {password: "Длина не менее 8 символов"}})
    }
    return true;

}


