import Address from '../models/Address.js';


// save Address 
export const saveAddress = async (req, res) => {
    try {

        const address = await Address.create(req.body);
        res.json({ messsage: "Address saved succesfully", address });

    } catch (error) {
        res.status(500).json({ message: "Error saving address", error });

    }
};


// Get Address  by User ID
export const getAddress = async (req, res) => {
    try {

        const addresses = await Address.find({
            userId: req.params.userId
        })
        res.json(addresses);

    } catch (error) {
        res.status(500).json({ message: "Error saving address", error });

    }
}


