import express from 'express';
import { saveAddress, getAddress } from '../controllers/addressController.js';

const router = express.Router();

router.post('/add', saveAddress);
router.get('/:userId', getAddress);

export default router;

// {
//     "userId" : "your user Id",
//     "fullname": "saqib sheikh",
//     "phone" "2334567876",
//     "addressLine: "sector 15, Near Metro",
//     "city": "karachi",
//     "state": "Strin",
//     "pincode": "121007"
// }