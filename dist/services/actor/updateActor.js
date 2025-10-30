import Actor from "../../model/actor/Actor.js";
const update = async (data, id) => {
    try {
        const [qtd] = await Actor.update(data, {
            where: {
                id: id
            }
        });
        if (qtd === 0) {
            return false;
        }
        const actor = await Actor.findByPk(id);
        return actor || false;
    }
    catch (error) {
        console.error("Erro ao atualizar ator:", error);
        return false;
    }
};
export default update;
//# sourceMappingURL=updateActor.js.map