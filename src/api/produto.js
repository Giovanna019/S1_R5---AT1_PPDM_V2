import api from "./api.js";
import axios from "axios";

// Objeto responsável por gerenciar as requisições (CRUD) de produtos
export const produtoRep = {

    // Busca todos os produtos cadastrados no banco
    async findAll() {
        try {
            const response = await api.get('/produtos');

            // Retorna a lista de resultados vinda da API
            return response.data.resultado;

        } catch (error) {
            console.error('Erro ao buscar produtos:', error);
            throw error; // Repassa o erro para ser tratado na tela correspondente
        }
    },

    // Cadastra um novo produto na API incluindo o upload de imagem
    async create(categoriaId, nomeProduto, valorProduto, imagem) {

        try {

            // Cria a estrutura para envio de dados com arquivos (Multipart Form Data)
            const formData = new FormData();

            formData.append('idCategoria', String(categoriaId));
            formData.append('nome', nomeProduto);
            formData.append('valor', String(valorProduto));

            // Anexa o objeto da imagem estruturado para o React Native
            formData.append('image', {
                uri: imagem.uri,
                name: imagem.fileName || 'produto.jpg',
                type: imagem.mimeType || 'image/jpeg'
            });

            // Insere novo produto no banco via requisição POST configurando o cabeçalho correto
            const response = await api.post(
                '/produtos',
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            return response.data;

        } catch (error) {
            console.error('Erro ao criar produto:', error);
            throw error; // Repassa o erro para ser tratado na tela correspondente
        }
    },

    // Atualiza os dados de um produto existente
    async update(produto) {
        try {
            // Recebe o objeto produto contendo o nome, valor e o id
            const response = await api.put( 
                '/produtos',
                {
                    nome: produto.nome,
                    valor: produto.valor
                },
                {
                    // Envia o id do produto como parâmetro na URL (Query Parameter: ?id=...)
                    params: {
                        id: produto.id
                    }
                }
            ); 

            return response.data;
        
        } catch (error) {
            console.error('Erro ao atualizar produto:', error); // Corrigido o texto do log de categoria para produto
            throw error; // Repassa o erro para ser tratado na tela correspondente
        }
    },

    // Remove um produto do banco através do ID passado na rota
    async delete(idProduto) {
        try {
            const response = await api.delete(`/produtos/${idProduto}`);
            return response.data;
        } catch (error) {
            console.error('Erro ao deletar produto:', error);
            throw error; // Repassa o erro para ser tratado na tela correspondente
        }
    }
}