# Prumo · Carrinho de compras

Entregável 03 da atividade de React. A Prumo é uma loja fictícia de acessórios de mesa, implementada com React, Vite e Tailwind CSS.

## Reflexão

### Por que não devemos mutar o estado diretamente e qual a importância do spread operator no React?

`carrinho.push(item)` modifica o array que a renderização atual recebeu como estado. A mutação, por si só, não solicita uma nova renderização. Se passarmos o mesmo array à função atualizadora, o React pode ignorar a atualização porque compara o estado anterior e o próximo com `Object.is`. Além disso, a mutação altera os dados que outras renderizações ou funções já tinham como referência.

`[...carrinho, item]` cria um novo array e preserva o anterior. Ao chamar `setCarrinho((atual) => [...atual, item])`, o React recebe uma nova referência, e a função atualizadora trabalha com o estado mais recente mesmo quando atualizações são agrupadas. Após atualizar o estado, o React executa o componente novamente e aplica ao DOM as mudanças necessárias.

O spread faz uma cópia superficial. Por isso, ao mudar a quantidade, o projeto também copia o objeto daquele item (`{ ...item, quantity: item.quantity + 1 }`). O total vem de um `reduce` sobre o carrinho em cada renderização, evitando guardar uma segunda versão do mesmo dado no estado.

## Imagens

As imagens ilustrativas do catálogo foram geradas com a ferramenta integrada de geração de imagens. A composição solicitada foi um tríptico de fotografia de produto com garrafa térmica grafite, caderno de linho bege e organizador oliva, com luz suave e fundos neutros. Cada produto foi recortado em `public/produtos/`.
