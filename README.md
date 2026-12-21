# Dev Burguer API

Back-end de estudo para o cardápio e os pedidos de uma hamburgueria. A API permite cadastrar usuários, abrir sessão, consultar produtos e categorias e registrar pedidos. O repositório não contém a interface da loja nem processa pagamentos.

## O que está implementado

| Área | Rotas | Acesso definido no código |
| --- | --- | --- |
| Conta e sessão | `POST /users`, `POST /sessions` | Público |
| Catálogo | `GET /products`, `GET /categories` | Sessão autenticada |
| Gestão do catálogo | `POST /products`, `PUT /products/:id`, `POST /categories`, `PUT /categories/:id` | Administrador; aceita upload de imagem |
| Pedidos | `POST /orders`, `GET /orders` | Sessão autenticada |
| Status do pedido | `PUT /orders/:id` | Administrador |

Exemplo do corpo de `POST /orders`, usando um produto já cadastrado:

```json
{
  "products": [{ "id": 1, "quantity": 2 }]
}
```

## Tecnologias e organização

- **Node.js e Express** para HTTP; **JWT** para sessão; **Yup** para validação e **Multer** para upload.
- **PostgreSQL e Sequelize** para usuários e catálogo; **MongoDB e Mongoose** para os pedidos.
- [Rotas](src/routes.js) mostram os controles de acesso. O [controlador de pedidos](src/app/controllers/OrderController.js) consulta o catálogo no PostgreSQL e salva no MongoDB os dados do usuário, os produtos e o status.

## Execução local e limites

Use uma versão do Node.js compatível com `node --watch` e bancos descartáveis de desenvolvimento. Revise e substitua as configurações de conexão antes de iniciar; não use credenciais ou bases de produção. A inicialização sincroniza o esquema do PostgreSQL.

```bash
npm install
npm run dev
```

O servidor escuta em `http://localhost:3001`. O `package.json` não declara um comando de testes. Esta é uma implementação didática: a listagem de pedidos não tem filtro por usuário e deve ser revista antes de qualquer uso com dados reais.
