import bcrypt from 'bcrypt';
import crypto from 'crypto';
import User from '../../model/user/user.js';
const create = async (user) => {
    try {
        if (!user.password) {
            console.error("Senha não fornecida para criação de usuário.");
            return false;
        }
        const hash = await bcrypt.hash(user.password, 10);
        const now = Date.now().toString();
        const token = crypto.createHash("md5").update(now).digest("hex");
        const userCreate = await User.create({
            name: user.name,
            email: user.email,
            password: hash,
            token: token
        });
        if (!userCreate) {
            return false;
        }
        return userCreate;
    }
    catch (error) {
        console.error("Erro ao criar usuário:", error);
        return false;
    }
};
export default create;
//# sourceMappingURL=createUser.js.map