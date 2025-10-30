import { DataTypes, Model } from "@sequelize/core";
import sequelize from "../../config/database.js";
import Actor from "../actor/Actor.js";
class Movie extends Model {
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
});
export default Movie;
//# sourceMappingURL=Movies.js.map