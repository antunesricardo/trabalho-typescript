import { DataTypes, Model } from "@sequelize/core"
import sequelize from "../../config/database.js"

interface ActorAttributes {
    id: number
    name: string
    city: string
    uf: string
}

interface ActorCreationAttributes extends Partial<ActorAttributes> {}

class Actor extends Model<ActorAttributes, ActorCreationAttributes> implements ActorAttributes {
    declare id: number
    declare name: string
    declare city: string
    declare uf: string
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
})

export default Actor
