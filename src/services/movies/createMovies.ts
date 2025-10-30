import Movie from "../../model/movies/Movies.js"

interface CreateMovieResponse {
    success: string[]
    error: string[]
}

const createByList = async (movies: string[], actorId: number): Promise<CreateMovieResponse> => {
    const response: CreateMovieResponse = {
        success: [],
        error: []
    }

    try {
        for (const movie of movies) {
            const movieCreate = await Movie.create({
                name: movie,
                actorId: actorId
            })
    
            if (!movieCreate) {
                response.error.push(movie)
                continue
            }
    
            response.success.push(movie)
        }
    } catch (error) {
        console.error("Erro ao criar filmes:", error)
    }

    return response
}

export default createByList
