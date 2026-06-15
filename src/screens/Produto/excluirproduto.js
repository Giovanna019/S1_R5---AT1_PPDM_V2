// Função para deletar um produto
async function handleDelete(id) {

  // Exibe o ID recebido no console para debug
  console.log('ID recebido:', id);

  // Exibe alerta de confirmação
  Alert.alert(
    'Confirmação',
    'Deseja realmente excluir este produto?',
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
                'ID do produto inválido'
              );
              return;
            }

            // Executa exclusão pela API
            const response = await api.delete(`/produtos/${id}`);

            // Debug: exibe retorno da API
            console.log('Resposta:', response.data);

            // Mensagem de sucesso
            Alert.alert(
              'Sucesso',
              'Produto excluído com sucesso'
            );

            // Atualiza lista após exclusão
            await loadData();

          } catch (error) {

            // Debug dos erros
            console.log('Status:', error.response?.status);
            console.log('Data:', error.response?.data);
            console.log('Erro:', error.message);

            // Exibe mensagem de erro
            Alert.alert(
              'Erro',
              'Não foi possível excluir o produto'
            );

          }
        }
      }
    ]
  );
}