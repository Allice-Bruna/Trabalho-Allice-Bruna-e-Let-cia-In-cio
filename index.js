const express = require('express');
const pool = require('./src/db');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Rota para buscar todos os produtos
app.get('/produtos', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM produtos');
        res.json(rows);
    } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        res.status(500).send('Erro interno do servidor');
    }
});

// Rota para buscar um produto específico pelo ID
app.get('/produtos/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await pool.query('SELECT * FROM produtos WHERE id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).send('Produto não encontrado');
        }
        res.json(rows[0]);
    } catch (error) {
        console.error('Erro ao buscar produto:', error);
        res.status(500).send('Erro interno do servidor');
    }
});

// Rota para atualizar um produto (PUT)
app.put('/produtos/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, descricao, preco } = req.body;
    try {
        const [result] = await pool.query(
            'UPDATE produtos SET nome = ?, descricao = ?, preco = ? WHERE id = ?',
            [nome, descricao, preco, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).send('Produto não encontrado');
        }
        res.json({ id, nome, descricao, preco });
    } catch (error) {
        console.error('Erro ao atualizar produto:', error);
        res.status(500).send('Erro interno do servidor');
    }
});

// Rota para deletar um produto (DELETE)
app.delete('/produtos/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM produtos WHERE id = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).send('Produto não encontrado');
        }
        res.status(204).send(); // 204 No Content
    } catch (error) {
        console.error('Erro ao deletar produto:', error);
        res.status(500).send('Erro interno do servidor');
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});