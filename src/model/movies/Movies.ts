import { DataTypes, Model } from "@sequelize/core"
import sequelize from "../../config/database.js"
import Actor from "../actor/Actor.js"

interface MovieAttributes {
    id: number
    name: string
    actorId: number
}

interface MovieCreationAttributes extends Partial<MovieAttributes> {}

class Movie extends Model<MovieAttributes, MovieCreationAttributes> implements MovieAttributes {
    declare id: number
    declare name: string
    declare actorId: number
}

Movie.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    actorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Actor,
            key: "id"
        }
    }
}, {
    sequelize,
    tableName: 'movies',
    timestamps: true
})

export default Movie
