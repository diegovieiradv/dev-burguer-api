import mongoose from 'mongoose';
import Category from '../models/Category.js'; // caminho corrigido

const OrderSchema = new mongoose.Schema(
  {
    user: {
      id: {
        type: String,
        required: true,
      },
      name: {
        type: String,
        required: true,
      },
    },
    products: [
      {
        id: {
          type: Number,
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        price: {
          type: String,
          required: true,
        },
        Category: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
        url: {
          type: String,
          required: true,
        },
      },
    ],
    status: {
      type: String,
      required: true,
      default: 'Pedido realizado com sucesso!',
    },
  },
  { timestamps: true },
);

export default mongoose.model('Order', OrderSchema);
