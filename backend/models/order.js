
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    // Customer account reference
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    address: {
      type: String,
      required: true,
      trim: true
    },

    cart: {
      type: [
        {
          id: mongoose.Schema.Types.Mixed,
          title: {
            type: String,
            required: true
          },
          image: String,
          price: {
            type: mongoose.Schema.Types.Mixed,
            required: true
          },
          quantity: {
            type: Number,
            required: true,
            min: 1
          }
        }
      ],
      validate: {
        validator: cart => cart.length > 0,
        message: 'Order cart cannot be empty'
      }
    },

    total: {
      type: Number,
      required: true,
      min: 0
    },

    payment: {
      type: String,
      enum: ['cod', 'online'],
      required: true
    },

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

module.exports =
  mongoose.models.Order ||
  mongoose.model('Order', orderSchema);
