import * as Yup from 'yup';
import Product from '../models/Product.js'; // Sequelize
import Category from '../models/Category.js'; // Sequelize
import Order from '../schemas/Order.js'; // Mongoose

class OrderController {
  async store(request, response) {
    // Validação dos produtos enviados
    const schema = Yup.object({
      products: Yup.array()
        .of(
          Yup.object({
            id: Yup.number().required(),
            quantity: Yup.number().required(),
          }),
        )
        .required(),
    });

    try {
      schema.validateSync(request.body, { abortEarly: false, strict: true });
    } catch (err) {
      return response
        .status(400)
        .json({ error: 'Falha na validação', messages: err.errors });
    }

    const { user } = request; // setado pelo authMiddleware
    const { products } = request.body;

    // Buscar produtos no PostgreSQL
    const productIds = products.map((p) => p.id);
    const findedProducts = await Product.findAll({
      where: { id: productIds },
      include: {
        model: Category,
        as: 'category',
        attributes: ['name'],
      },
    });

    // Mapear produtos para incluir quantidade e categoria
    const mapedProducts = findedProducts.map((product) => {
      const quantity = products.find((p) => p.id === product.id).quantity;
      return {
        id: product.id,
        name: product.name,
        price: product.price.toString(),
        Category: product.category.name,
        quantity,
        url: product.path || '',
      };
    });

    console.log('User ID:', user.id);
    console.log('User Name:', user.name);
    console.log('Produtos enviados:', mapedProducts);

    try {
      // Criar o pedido no MongoDB
      const order = await Order.create({
        user: { id: user.id, name: user.name },
        products: mapedProducts,
        status: 'Pedido realizado com sucesso!',
      });

      console.log('Pedido criado no MongoDB:', order);

      return response.status(201).json(order);
    } catch (err) {
      console.error('Erro ao criar pedido no MongoDB:', err);
      return response
        .status(500)
        .json({ error: 'Erro ao criar pedido no MongoDB' });
    }
  }
  async update(request, response) {
    // Validação dos produtos enviados
    const schema = Yup.object({
      status: Yup.string().required(),
    });

    try {
      schema.validateSync(request.body, { abortEarly: false, strict: true });
    } catch (err) {
      return response
        .status(400)
        .json({ error: 'Falha na validação', messages: err.errors });
    }
    const { status } = request.body;
    const { id } = request.params;

    try {
      await Order.updateOne({ _id: id }, { status });
    } catch (err) {
      return response.status(400).json({ error: 'Erro ao atualizar pedido' });
    }

    return response.status(200).json({ message: 'Pedido atualizado' });
  }
  async index(request, response) {
    const orders = await Order.find();
    return response.status(200).json(orders);
  }
}

export default new OrderController();
