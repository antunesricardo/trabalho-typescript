import Model from "../../model/index.js";
const getOne = async (id) => {
    try {
        const actor = await Model.Actor.findOne({
            where: {
                id: id,
            },
        });
        if (!actor) {
            return null;
        }
        return actor;
    }
    catch (error) {
        console.error("Erro ao buscar ator:", error);
        return null;
    }
};
export default getOne;
//# sourceMappingURL=getActor.js.map