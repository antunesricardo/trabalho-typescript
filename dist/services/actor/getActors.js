import Actor from "../../model/actor/Actor.js";
import Movie from "../../model/movies/Movies.js";
const getAll = async () => {
    try {
        const actors = await Actor.findAll({
            include: Movie
        });
        return actors;
    }
    catch (error) {
        console.error("Erro ao buscar atores:", error);
        return [];
    }
};
export default getAll;
//# sourceMappingURL=getActors.js.map