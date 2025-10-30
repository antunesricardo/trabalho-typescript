import { Request, Response, NextFunction } from "express"
import User from "../model/user/user.js"

const auth = async (req: Request, res: Response, next: NextFunction) => {
    const headers = req.headers
    const xApiKey = headers['x-api-key'] as string | undefined

    if (!xApiKey) {
        return res.status(401).json({
            message: "você precisa passar o x-api-key"
        })
    }

    try {
        const user = await User.findOne({
            where: {
                token: xApiKey
            }
        })
    
        if (!user) {
            return res.status(401).json({
                message: "você não esta autorizado"
            })
        }

        next()
    } catch (error) {
        console.error("Erro na autenticação:", error)
        return res.status(500).json({
            message: "Erro interno do servidor durante a autenticação"
        })
    }
}

export default auth
