import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity must be at least 1'],
        default: 1,
    },
    price: {
        type: Number,
        required: true, // Snapshot of price when added to cart
    },
});

const cartSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true, // One cart per user
        },
        items: [cartItemSchema],
    },
    {
        timestamps: true,
    }
);

// Virtual for total amount
cartSchema.virtual('totalAmount').get(function () {
    return this.items.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);
});

// Virtual for total items count
cartSchema.virtual('totalItems').get(function () {
    return this.items.reduce((total, item) => total + item.quantity, 0);
});

// Ensure virtuals are included in JSON output
cartSchema.set('toJSON', { virtuals: true });
cartSchema.set('toObject', { virtuals: true });

// Method to add item to cart
cartSchema.methods.addItem = function (productId, quantity, price) {
    const existingItem = this.items.find(
        (item) => item.product.toString() === productId.toString()
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        this.items.push({ product: productId, quantity, price });
    }

    return this.save();
};

// Method to remove item from cart
cartSchema.methods.removeItem = function (productId) {
    this.items = this.items.filter(
        (item) => item.product.toString() !== productId.toString()
    );
    return this.save();
};

// Method to update item quantity
cartSchema.methods.updateItemQuantity = function (productId, quantity) {
    const item = this.items.find(
        (item) => item.product.toString() === productId.toString()
    );

    if (item) {
        if (quantity <= 0) {
            return this.removeItem(productId);
        }
        item.quantity = quantity;
    }

    return this.save();
};

// Method to clear cart
cartSchema.methods.clearCart = function () {
    this.items = [];
    return this.save();
};

const Cart = mongoose.models.Cart || mongoose.model('Cart', cartSchema);

export default Cart;
