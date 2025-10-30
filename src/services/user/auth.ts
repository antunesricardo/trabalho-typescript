import bcrypt from "bcrypt"
import User from "../../model/user/user.js"

const login = async (email: string, password: string): Promise<User | false> => {
    try {
        const user = await User.findOne({
            where: {
                email
            }
        })
    
        if (!user) {
            return false
        }
    
        // O campo password pode ser opcional na interface, mas aqui ele deve existir no objeto retornado do DB
        if (!user.password) {
            console.error("Usuário encontrado sem senha no banco de dados.")
            return false
        }

        const match = await bcrypt.compare(password, user.password)
    
        if (!match) {
            return false
        }
    
        return user
    } catch (error) {
        console.error("Erro no login:", error)
        return false
    }
}

export default login
