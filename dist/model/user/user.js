import { DataTypes, Model } from "@sequelize/core";
import sequelize from "../../config/database.js";
class User extends Model {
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
});
export default User;
//# sourceMappingURL=user.js.map