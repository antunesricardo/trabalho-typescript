import { DataTypes, Model } from "@sequelize/core"
import sequelize from "../../config/database.js"

interface UserAttributes {
    id: number
    name: string
    email: string
    password?: string // A senha pode ser opcional em alguns contextos (ex: após hash)
    token?: string // O token pode ser opcional
}

interface UserCreationAttributes extends Partial<UserAttributes> {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    declare id: number
    declare name: string
    declare email: string
    declare password?: string
    declare token?: string
}

User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING(60),
        allowNull: false
    },
    token: {
        type: DataTypes.STRING(255),
        allowNull: true // Alterado para true, pois o token pode ser nulo antes do login
    }
}, {
    sequelize,
    tableName: 'users',
    timestamps: true
})

export default User
