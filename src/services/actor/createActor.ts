import Model from "../../model/index.js"
import Actor from "../../model/actor/Actor.js"

interface ActorData {
    name: string
    uf: string
    city: string
}

const createActor = async (actor: ActorData): Promise<Actor | false> => {
    try {
        const createdActor = await Model.Actor.create({
            name: actor.name,
            uf: actor.uf,
            city: actor.city
        })  

        if (!createdActor) {
            return false
        }

        return createdActor
    } catch (error) {
        console.error("Erro ao criar ator:", error)
        return false
    }
}

export default createActor
