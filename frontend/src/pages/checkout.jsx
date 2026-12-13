import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";


export default function Checkout() {
    const userId = localStorage.getItem("userId");
    const [address, setAddress] = useState([]);
    const [selectAddress, setSelectAddress] = useState(null);
    const [cart, setCart] = useState(null);
    const navigate = useNavigate();

    // console.log(address)

    useEffect(() => {
        if (!userId) {
            navigate("/");
            return;
        }
        api.get(`/cart/${userId}`).then((res) => setCart(res.data));
        api.get(`/address/${userId}`).then((res) => {
            setAddress(res.data);
            setSelectAddress(res.data[0]);    //Defaults to first Address
        });
    }, []);

    if (!cart) {
        return <div>Loading....</div>
    }

    const total = cart.items.reduce((sum, item) => sum + item.productId.price * item.quantity, 0);


    const placeOrder = async () => {
        if (!selectAddress) {
            alert("Place Select an address");
            // navigate("/order-success");
            return;
        }

        try {
            const res = await api.post("/order/place", {
                userId,
                address: selectAddress,
            })

            alert("Order Placed Suddessfully")
            navigate("/order-success");

                   
        } catch (err) {
            alert(err.response?.data?.message || "Order Failed");
            console.log(err.response?.data);
        }

    }


    return (
        <div className="max-w-xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Checkout</h1>
            <h2 className="font-semibold mb-2">Select Address</h2>
            {

                address.map((addr) => {
                    return (
                        <label key={addr._id} className="block border p-3 rounded cursor-pointer">
                            <input type="radio" name="address" checked={selectAddress?._id === addr._id} onChange={() => setSelectAddress(addr)} className="mr-2" />
                            <strong>{addr.fullName}</strong>
                            <p className="text-sm">
                                {addr.addressLine}, {addr.city}, {addr.state} = {addr.pincode}
                            </p>
                            <p className="text-sm">{addr.phone}</p>
                        </label>)
                })

            }

            <h2 className="font-semibold mb-2">Order Summary</h2>
            <p>Total Amount : ${total}</p>

            <button onClick={placeOrder} className="mt-4 w-full bg-red-500 text-white p-2 rounded">
                Place Order (COD)
            </button>
        </div>
    )
}