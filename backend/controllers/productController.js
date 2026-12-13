import product from '../models/product.js';

// create a new product 
export const createProduct = async (req, res) => {
    try {
        const productss = await product.create(req.body);
        res.json({
            message: 'Product Created Successfully',
            productss,
        })

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};


// Gell all  product

export const getallproduct = async (req, res) => {
    try {
        const { search, category } = req.query;

        let filter = {};
        
        if (search) {
            filter.title = { $regex: search, $options: 'i' }; //  Case insensitive
        }

        if (category) {
            filter.category = category;
        }

        const products = await product.find(filter).sort({ createdAt: -1 });
        res.json(products);

    } catch (error) {

        res.status(500).json({ message: 'Server Error', error });
    }
}

// update product

export const updateproduct = async (req, res) => {
    try {
        const updated = await product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json({
            message: 'Product Updated Successfully',
            updated,
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
}


// Delete product

export const deleteproduct = async (req, res) => {
    try {
        await product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Producd Delete Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
} 
