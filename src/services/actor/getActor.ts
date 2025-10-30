import Model from "../../model/index.js"
import Actor from "../../model/actor/Actor.js"

const getOne = async (id: string): Promise<Actor | null> => {
  try {
    const actor = await Model.Actor.findOne({
      where: {
        id: id,
      },
    })

    if (!actor) {
      return null
    }

    return actor
  } catch (error) {
    console.error("Erro ao buscar ator:", error)
    return null
  }
}

export default getOne
