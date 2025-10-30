import Actor from "../../model/actor/Actor.js";
const destroy = async (id) => {
    try {
        const actor = await Actor.destroy({
            where: {
                id: id
            }
        });
        if (actor === 0) {
            return false;
        }
        return actor;
    }
    catch (error) {
        console.error("Erro ao deletar ator:", error);
        return false;
    }
};
export default destroy;
//# sourceMappingURL=destroyActor.js.map