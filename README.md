# Prumo · Carrinho de compras

Entregável 03 da atividade de React. A Prumo é uma loja fictícia de acessórios de mesa, implementada com React, Vite e Tailwind CSS.

**Repositório da entrega:** [MatheusCarvalhon/entregavel-03](https://github.com/MatheusCarvalhon/entregavel-03)

## Como executar

Com Node.js 20.19+ ou 22.12+ e npm:

```bash
git clone https://github.com/MatheusCarvalhon/entregavel-03.git
cd entregavel-03
npm ci
npm run dev
```

Abra o endereço mostrado pelo Vite, normalmente `http://localhost:5173`. Para gerar a versão de produção, execute `npm run build`.

## Roteiro da atividade

1. **Contador.** Use os botões de aumentar, diminuir e zerar. O valor é mantido por `useState` e aparece atualizado após a renderização.
2. **Carrinho.** Adicione produtos pelo catálogo e veja o botão mudar para **Adicionado**. Use os controles do carrinho para ajustar as quantidades ou retirar um produto. O total é recalculado a partir dos itens e exibido em reais.
3. **Checkout.** Clique em **Finalizar pedido** com o nome em branco para ver a borda vermelha e a mensagem de erro. Um nome com apenas espaços também é inválido. Informe um nome e mantenha pelo menos um item no carrinho para confirmar o pedido simulado.

## Reflexão

### Por que não devemos mutar o estado diretamente e qual a importância do spread operator no React?

`carrinho.push(item)` modifica o array que a renderização atual recebeu como estado. A mutação, por si só, não solicita uma nova renderização. Se passarmos o mesmo array à função atualizadora, o React pode ignorar a atualização porque compara o estado anterior e o próximo com `Object.is`. Além disso, a mutação altera os dados que outras renderizações ou funções já tinham como referência.

`[...carrinho, item]` cria um novo array e preserva o anterior. Ao chamar `setCarrinho((atual) => [...atual, item])`, o React recebe uma nova referência, e a função atualizadora trabalha com o estado mais recente mesmo quando atualizações são agrupadas. Após atualizar o estado, o React executa o componente novamente e aplica ao DOM as mudanças necessárias.

O spread faz uma cópia superficial. Por isso, ao mudar a quantidade, o projeto também copia o objeto daquele item (`{ ...item, quantity: item.quantity + 1 }`). O total vem de um `reduce` sobre o carrinho em cada renderização, evitando guardar uma segunda versão do mesmo dado no estado.

## Imagens

As imagens ilustrativas do catálogo foram geradas com a ferramenta integrada de geração de imagens. A composição solicitada foi um tríptico de fotografia de produto com garrafa térmica grafite, caderno de linho bege e organizador oliva, com luz suave e fundos neutros. Cada produto foi recortado em `public/produtos/`.
