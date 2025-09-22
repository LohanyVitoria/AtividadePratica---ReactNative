//importação do React que é a base para criar os componentes em React native e o Hook "useState"
import React, { useState } from 'react';
// Importação dos componentes visuais do React Native utilizados
import {
  View,
  Text,
  FlatList,
  Button,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';

// componente em que está o cabeçalho (header)
function Header({ produtoDoDia }) {
  return (
    <View>
      <View style={{ backgroundColor: '#B0C4DE' }}>
        <Text
          style={{
            fontSize: 20,
            textAlign: 'center',
            margin: 5,
            fontWeight: 'bold',
            paddingTop: 8,
          }}>
          🛒 Mercadinho da Esquina 🛒
        </Text>
        <Text style={{ fontSize: 20, textAlign: 'center', marginBottom: 15 }}>
          Seja bem-vindo(a)!
        </Text>
      </View>
      <View style={{ padding: 5 }}></View>
      <Text
        style={{
          fontSize: 15,
          textAlign: 'center',
          backgroundColor: '#EBC460',
          marginBottom: 20,
          padding: 10,
          fontWeight: 'bold',
          elevation: 3,
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.1,
          shadowRadius: 5,
        }}>
        🚨 Produto do dia: {produtoDoDia.nome} por apenas {produtoDoDia.preco}!
      </Text>
    </View>
  );
}

// Componente principal do App
export default function App() {
  //Array contendo a lista de produtos
  const ListaProdutos = [
    { id: 1, nome: 'Banana (Kg)', preco: 4.99 },
    { id: 2, nome: 'Pão de forma', preco: 5.59 },
    { id: 3, nome: 'Leite integral 1L', preco: 4.39 },
    { id: 4, nome: 'Maçã (Kg)', preco: 10.99 },
    { id: 5, nome: 'Farinha de trigo', preco: 4.99 },
    { id: 6, nome: 'Arroz 500g', preco: 5.99 },
    { id: 7, nome: 'Biscoito Waffer', preco: 2.99 },
    { id: 8, nome: 'Açúcar Refinado 1kg', preco: 3.99 },
    { id: 9, nome: 'Café 500g', preco: 25.95 },
    { id: 10, nome: 'Detergente líquido', preco: 1.99 },
  ];

  //Variavel contendo o produto do dia que será acessado pela posição do produto na Array ListaProdutos, no qual o produto de id=1 está na posição 0 da array.
  const [produtoDoDia] = useState(ListaProdutos[2]);

  // Estado para o carrinho (inicialmente vazio)
  const [carrinho, setCarrinho] = useState([]);

  // Função para adicionar um produto ao carrinho
  // Verifica se o produto já existe no carrinho, se sim, incrementa a quantidade, caso não, adiciona novo
  // antCarrinho é a condição anterior do carrinho para que seja feita a atualização de quantidade
  function AdicionarItemCarrinho(produto) {
    setCarrinho((antCarrinho) => {
      const itemExistente = antCarrinho.find((item) => item.id === produto.id);
      if (itemExistente) {
        // Incrementa quantidade se já existe
        return antCarrinho.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      } else {
        // Adiciona novo item com quantidade 1
        return [...antCarrinho, { ...produto, quantidade: 1 }];
      }
    });
  }

  // Função para remover um item do carrinho (reduz quantidade em 1)
  // Se quantidade chegar a 0, remove o item completamente
  const removerDoCarrinho = (id) => {
    setCarrinho((antCarrinho) => {
      const itemExistente = antCarrinho.find((item) => item.id === id);
      if (itemExistente) {
        if (itemExistente.quantidade > 1) {
          // Reduz quantidade se maior que 1
          return antCarrinho.map((item) =>
            item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item
          );
        } else {
          // Remove o item se quantidade for 1
          // o filter retornará os elementos que compreendem a condição de não ter o mesmo id que o produto removido
          return antCarrinho.filter((item) => item.id !== id);
        }
      }
      return antCarrinho;
    });
  };

  // Função para calcular o total de itens no carrinho, inicia-se com o total 0
  const totalItens = carrinho.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  // Função para calcular o valor total usando o preço dos itens adicionados no carrinho, iniciando com o valor 0
  const valorTotal = carrinho.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  );

  function Carrinho({ item }) {
    return (
      <View style= {styles.resumoCarrinho}>
        <Text style={{fontSize: 15}}>{item.nome}</Text>
        <Text style={{fontSize: 15}}>
          R$ {(item.preco * item.quantidade).toFixed(2)} (x{item.quantidade})
        </Text>

        <TouchableOpacity
                style={{
                  backgroundColor: '#4682B4',
                  paddingHorizontal: 15,
                  paddingVertical: 8,
                  borderRadius: 5,
                }}
                onPress={() => removerDoCarrinho(item.id)}>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>
                  Remover
                </Text>
              </TouchableOpacity>
      </View>
    );
  }

  // Lista que mostra os produtos provenientes da Array ListaProdutos, mostrando os respectivos nomes e preços, cada item com seu botão para adicionar no Carrinho
  // A FlatList vai renderizar os itens da array e retornar na tela apenas o que foi pedido (nome e preço)

  return (

//Permite a rolagem do conteúdo na página
<ScrollView>

{/* Apresenta a função header que foi declarada anteriormente, utilizando o props produtoDoDia que é necessário para visualização do conteúdo */}
    <View>
      <Header produtoDoDia={produtoDoDia} />

      <View style={styles.lista}>
        <FlatList
          data={ListaProdutos}
          renderItem={({ item }) => (
            <View>
              <Text style={{ fontSize: 15, flex: 1, marginRight: 10 }}>
                {item.nome} - R$ {item.preco}
              </Text>
              
              <TouchableOpacity
                style={{
                  backgroundColor: '#4682B4',
                  paddingHorizontal: 15,
                  paddingVertical: 8,
                  borderRadius: 5,
                }}
                onPress={() => AdicionarItemCarrinho(item)}>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>
                  Adicionar
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>

      {/* O resumo do carrinho com o total de itens e o valor */}
      <View>
        <Text style={{fontSize: 18, fontWeight: 'bold', textAlign: 'center', backgroundColor: '#B0C4DE', padding: 10, marginTop: 15}}>🛒 Resumo do Carrinho 🛒</Text>

        <View style={{padding: 10}}>
        <Text style={{fontSize: 17}}>↪ Total de itens: {totalItens}</Text>
        <Text style={{fontSize: 17}}>↪ Valor total: R$ {valorTotal.toFixed(2)}</Text>
</View>

        <FlatList data={carrinho} renderItem={Carrinho} />
      </View>
    </View>
    </ScrollView>
  );
}

// Estilização do app (usando StyleSheet)
const styles = StyleSheet.create({
  lista: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: 15,
    marginBottom: 5,
    borderRadius: 10,
    elevation: 2,
    border: '2px solid black'
  },
  resumoCarrinho:{
   flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: 15,
    marginBottom: 5,
    borderRadius: 10,
    elevation: 2,
  border: '2px solid black'
  }
});
