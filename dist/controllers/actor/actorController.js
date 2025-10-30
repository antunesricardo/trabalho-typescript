import getOne from "../../services/actor/getActor.js";
import create from "../../services/actor/createActor.js";
import destroy from "../../services/actor/destroyActor.js";
import update from "../../services/actor/updateActor.js";
import getAll from "../../services/actor/getActors.js"; // Adicionado
import createByList from "../../services/movies/createMovies.js";
const getActor = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(400).json({
                message: "id é obrigatório",
            });
        }
        const actor = await getOne(id);
        if (!actor) {
            return res.status(404).json({
                message: "Ator não encontrado",
            });
        }
        return res.status(200).json({
            data: actor
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "ocorreu um erro",
        });
    }
};
const getActors = async (req, res) => {
    try {
        const actors = await getAll();
        return res.status(200).json({
            data: actors
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "ocorreu um erro",
        });
    }
};
const createActor = async (req, res) => {
    try {
        const { name, uf, city, movies } = req.body;
        if (!name || !uf || !city) {
            return res.status(400).json({
                message: "Nome, UF e cidade são obrigatórios",
            });
        }
        const createdActor = await create({ name, uf, city });
        if (!createdActor) {
            return res.status(400).json({
                message: "Erro ao criar o ator",
            });
        }
        let movieCreate = null;
        if (movies && Array.isArray(movies)) {
            movieCreate = await createByList(movies, createdActor.id);
        }
        return res.status(201).json({
            data: createdActor,
            movieCreate
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "ocorreu um erro",
        });
    }
};
const destroyActor = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(400).json({
                message: "ID é obrigatório"
            });
        }
        const actor = await destroy(id);
        if (!actor) {
            return res.status(400).json({
                message: "Erro na operação ou ator não encontrado"
            });
        }
        return res.status(200).json({
            message: "Deletado com sucesso",
            actor
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "ocorreu um erro",
        });
    }
};
const updateActor = async (req, res) => {
    try {
        const data = req.body;
        const id = req.params.id;
        if (!id) {
            return res.status(400).json({
                message: "ID é obrigatório"
            });
        }
        const actor = await update(data, id);
        if (!actor) {
            return res.status(400).json({
                message: "não foi possivel atualizar"
            });
        }
        return res.status(200).json({
            message: "atualizado com sucesso",
            actor
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "ocorreu um erro",
        });
    }
};
export default {
    getActor,
    getActors,
    createActor,
    destroyActor,
    updateActor
};
//# sourceMappingURL=actorController.js.map