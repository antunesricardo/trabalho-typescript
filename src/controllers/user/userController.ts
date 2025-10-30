import { Request, Response } from "express"
import login from '../../services/user/auth.js'
import createUser from '../../services/user/createUser.js'

const createUserController = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "os campos name, email e password é obrigatorio"
            })
        }

        const user = await createUser({ name, email, password })

        if (!user) {
            return res.status(500).json({
                message: "Erro ao criar usuário"
            })
        }

        return res.status(201).json({
            token: user.token
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "ocorreu um erro"
        })
    }
}

const authController = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: "email e senha obrigatorio"
            })
        }

        const user = await login(email, password)

        if (!user) {
            return res.status(401).json({
                message: "email ou senha invalidos"
            })
        }

        return res.json({
            message: "login realizado com sucesso",
            token: user.token
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "ocorreu um erro"
        })
    }
}

export default {
    createUser: createUserController,
    auth: authController
}
