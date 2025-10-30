import Movie from "../../model/movies/Movies.js";
const createByList = async (movies, actorId) => {
    const response = {
        success: [],
        error: []
    };
    try {
        for (const movie of movies) {
            const movieCreate = await Movie.create({
                name: movie,
                actorId: actorId
            });
            if (!movieCreate) {
                response.error.push(movie);
                continue;
            }
            response.success.push(movie);
        }
    }
    catch (error) {
        console.error("Erro ao criar filmes:", error);
    }
    return response;
};
export default createByList;
//# sourceMappingURL=createMovies.js.map