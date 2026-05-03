import jwt from "jsonwebtoken"

export const verifyToken = (token: string | undefined) =>
{
    if (!token) {return null}
    try {
        const tokenSplit = token?.split(' ')[1]
        return jwt.verify(tokenSplit, "xxxx-xxxxHFT5345FGG.RGER4hghty");
    } catch (error) {
        return null
    }
}