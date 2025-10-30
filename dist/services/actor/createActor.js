import Model from "../../model/index.js";
const createActor = async (actor) => {
    try {
        const createdActor = await Model.Actor.create({
            name: actor.name,
            uf: actor.uf,
            city: actor.city
        });
        if (!createdActor) {
            return false;
        }
        return createdActor;
    }
    catch (error) {
        console.error("Erro ao criar ator:", error);
        return false;
    }
};
export default createActor;
//# sourceMappingURL=createActor.js.map