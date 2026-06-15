
const IMPOSTO_GLOBAL = 0.10;

const meuCarrinho = {
  produtos: [],

  
  adicionarProduto(nome, preco) {
    
    const novoProduto = { nome, preco };
    this.produtos.push(novoProduto);
  },

  
  gerarRecibo() {

    const total = this.produtos.reduce((acumulador, produto) => acumulador + produto.preco, 0);
    
    
    const totalComImposto = total + (total * IMPOSTO_GLOBAL);


    return `Total da compra: R$ ${totalComImposto.toFixed(2)}`;
  }
};

meuCarrinho.adicionarProduto("vestido tubinho", 150.00);
meuCarrinho.adicionarProduto("blusa Floral", 85.00);

console.log(meuCarrinho.gerarRecibo());

