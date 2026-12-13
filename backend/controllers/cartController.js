import Cart from '../models/Cart.js';

// add item to cart
export const addToCart = async (req, res) => {
    try {

        const { userId, productId } = req.body;
        // console.log(req.body);


        let cart = await Cart.findOne({ userId });
        if (!cart) {
            cart = new Cart({
                userId,
                items: [
                    { productId, quantity: 1 }
                ]
            });
        } else {

            const item = cart.items.find(i => i.productId.toString() === productId)

            if (item) {
                item.quantity += 1;
            } else {
                cart.items.push({ productId, quantity: 1 });
            }
        }

        await cart.save();
        res.json({
            message: 'Item added to cart',
            cart
        });


    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
}


// add item to cart


export const removeItem = async (req, res) => {
    try {
        const { userId, productId } = req.body;
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: 'Cart Not found' });
        }

        // cart.items = cart.items.filter(i => i.productId.toStorage() !== productId);
        cart.items = cart.items.filter(i => i.productId.toString() !== productId)


        await cart.save();
        res.json({
            message: 'Item Removed From Cart',
            cart
        });

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });

    }

}


// update item to cart
export const updateQuantity = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;
        // console.log(userId, productId, quantity);


        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: "Cart Not found" });
        }

        const item = cart.items.find(i => i.productId.toString() === productId)


        if (!item) {
            return res.status(404).json({ message: 'Item not found in Cart' });
        }

        item.quantity = quantity;
        await cart.save()
        res.json({
            message: 'Item quantity Updated',
            cart
        });

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });

    }
}


// Get Cart by user ID

export const getCartbyUserId = async (req, res) => {
    try {

        const { userId } = req.params;
        const cart = await Cart.findOne({ userId }).populate('items.productId');
        res.json(cart);

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });

    }
}
