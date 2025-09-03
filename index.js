import express, { request, response } from "express";
import cors from "cors";
import sequelize from "./config/database.js";

const app = express();

const PORT = 3333;

//Tabelas
import Task from "./models/Task.js";

app.use(cors());
app.use(express.json());

try {
    await sequelize.authenticate()
    console.log("Base de dados conectada com sucesso")
    await sequelize.sync()
    console.log("Todos os dados foram sicronizados com sucesso")
} catch (error) {
    console.log(error)
    console.log("Não foi possivel coenctar a base de dados")
}


app.post("/tasks", async (request, response) => {

    try {
        const { titulo, descricao, completa } = request.body
        const NovaTask = await Task.create({ titulo, descricao, completa })
        response.status(201).json(NovaTask)
    } catch (error) {
        console.log(error)
        response.status(404).json({ menssagem: "Error ao criar tarefa" })
    }
})

app.get('/tasks', async (request, response) => {
    try {
        const tasks = await Task.findAll();
        response.status(200).json(tasks);
    } catch (error) {
        console.log(error)
        response.status(500).json({ menssagem: 'Erro ao buscar as tarefas' });
    }
});

app.get("/task/:id", async (request, response) => {
    try {
        const { id } = request.params;
        const task = await Task.findByPk(id);
        if (task) {
            response.status(200).json(task)
        } else {
            response.status(404).json({ menssagem: "tarefa não encontrada" })
        }
    } catch (error) {
        console.log(error)
        response.status(500).json({ menssagem: 'Erro ao busca a tarefa' });
    }
})

app.put("/task/:id", async (request, response) => {

    try {
        const { id } = request.params;
        const { titulo, descricao, completa } = request.body

        const task = await Task.findByPk(id);
        if (task) {
            task.titulo = titulo
            task.descricao = descricao
            task.completa = completa
            await task.save()
            response.status(200).json(task)
        } else {
            response.status(404).json({ menssagem: "tarefa não encontrada" })
        }

    } catch (error) {
        console.log(error)
        response.status(400).json({ menssagem: "Erro ao atualizar tarefa" })
    }
})

app.delete("/task/:id", async (request, response) => {
    try {
        const { id } = request.params
        const task = await Task.findByPk(id);
        if (task) {
            await task.destroy();
            response.status(204).send()
        } else {
            response.status(404).json({ menssagem: "tarefa não encontrada" })
        }
    } catch (error) {
        console.log(error)
        response.status(500).json({ menssagem: "erro ao deletar tarefa" })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor iniciado na porta: ${PORT}`)
})