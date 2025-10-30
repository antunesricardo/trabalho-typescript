import { DataTypes, Model } from "@sequelize/core";
import sequelize from "../../config/database.js";
class Actor extends Model {
}
Actor.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    city: {
        type: DataTypes.STRING,
        allowNull: false
    },
    uf: {
        type: DataTypes.STRING(2),
        allowNull: false
    }
}, {
    sequelize,
    tableName: 'actors',
    timestamps: true
});
export default Actor;
//# sourceMappingURL=Actor.js.map