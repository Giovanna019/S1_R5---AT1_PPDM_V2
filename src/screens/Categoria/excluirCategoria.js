import api from '../../api/api';

// Função para deletar uma categoria
async function handleDelete(id) {

  // Exibe o ID recebido no console para debug
  console.log('ID recebido:', id);

  // Exibe alerta de confirmação
  Alert.alert(
    'Confirmação',
    'Deseja realmente excluir esta categoria?',
    [
      {
        text: 'Cancelar',
        style: 'cancel'
      },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {

          try {

            // Validação básica do ID
            if (!id || id <= 0) {
              Alert.alert(
                'Atenção',
                'ID da categoria inválido'
              );
              return;
            }

            // Executa exclusão pela API
            const response = await api.delete(`/categorias/${id}`);

            // Debug: exibe retorno da API
            console.log('Resposta:', response.data);

            // Mensagem de sucesso
            Alert.alert(
              'Sucesso',
              'Categoria excluída com sucesso'
            );

            // Atualiza lista após exclusão
            await loadData();

          } catch (error) {

            // Debug dos erros
            console.log('Status:', error.response?.status);
            console.log('Data:', error.response?.data);
            console.log('Erro:', error.message);

            // Tratamento para categoria vinculada a produtos
            if (error.response?.status === 400 ||
                error.response?.status === 409) {

              Alert.alert(
                'Exclusão bloqueada',
                'Esta categoria possui produtos vinculados.'
              );

            } else {

              Alert.alert(
                'Erro',
                'Não foi possível excluir a categoria'
              );

            }

          }

        }
      }
    ]
  );
}