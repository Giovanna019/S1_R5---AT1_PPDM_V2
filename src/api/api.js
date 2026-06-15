import axios from 'axios';

// Cria e configura uma instância personalizada do Axios com a URL base atualizada do seu computador (IP: 10.87.169.95)
const api = axios.create({
  baseURL: 'http://10.87.169.95:8080',
});

export default api;

// Função responsável por enviar o comando de inicialização do banco de dados para a API
export async function initDB() {
  try {
    // Realiza uma requisição POST na rota '/init' para estruturar/alimentar o banco
    await api.post('/init');
    console.log('Banco de dados inicializado com sucesso!');
  } catch (error) {
    console.error('Erro ao inicializar o banco de dados:', error);
    throw error; // Repassa o erro para que o arquivo que o chamou possa tratá-lo
  }
}