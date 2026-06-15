import api from "./api.js";
import axios from "axios";

// Objeto responsável por gerenciar as requisições (CRUD) de categorias
export const categoriaRep = {

    // Busca todas as categorias cadastradas no banco
    async findAll() { 
        try {
            const response = await api.get('/categorias');
            // Retorna a lista de resultados vinda da API
            return response.data.resultado;
        } catch (error) {
            console.error('Erro ao buscar categorias:', error);
            throw error; // Repassa o erro para ser tratado na tela correspondente
        }
    },

    // Cadastra uma nova categoria na API
    async create(nomeCategoria) {
        try {
            const response = await api.post('/categorias', { nome: nomeCategoria, descricao: 'teste padrao' });
            return response.data;

        } catch (error) {
            console.error('Erro ao criar categoria:', error);
            throw error; // Repassa o erro para ser tratado na tela correspondente
        }
    },

    // Atualiza os dados de uma categoria existente
    async update(categoria) {
        try {
            // Recebe o objeto categoria contendo o nome e o id
            const response = await api.put( 
                '/categorias',
                {
                    nome: categoria.nome,
                    descricao: 'teste padrao'
                },
                {
                    // Envia o id da categoria como parâmetro na URL (Query Parameter: ?id=...)
                    params: {
                        id: categoria.id
                    }
                }
            );

            return response.data;

        } catch (error) {
            console.error('Erro ao atualizar categoria:', error);
            throw error; // Repassa o erro para ser tratado na tela correspondente
        }
    },

    // Remove uma categoria do banco através do ID passado na rota
    async delete(idCategoria) {
        try {
            const response = await api.delete(`/categorias/${idCategoria}`);
            return response.data;
        } catch (error) {
            console.error('Erro ao deletar categoria:', error);
            throw error; // Repassa o erro (fundamental para capturar a 'exclusão bloqueada')
        }
    }

};