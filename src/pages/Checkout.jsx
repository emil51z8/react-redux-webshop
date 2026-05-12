import { useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";

function Checkout() {
    
    const cart = useSelector((state) => state.cart.cart);
    const dispatch = useDispatch();

    const navigate = useNavigate();

    const totalPrice = cart.reduce((sum, bike) => sum + bike.price, 0);

    function handleOrder() {
        dispatch(clearCart());
        alert("🎉🎉Tak for dit køb!🎉🎉");
        navigate("/");
    }

    return (
        <div className="checkout-container">
            <h1>Betaling</h1>

            <div className="checkout-summary">
                <h2>Ordre overblik</h2>
                {cart.map((bike, index) => (
                    <div key={index} className="checkout-item">
                        <span>{bike.name}</span>
                        <span>{bike.price.toLocaleString()} kr.</span>
                    </div>
                ))}
                <div className="checkout-total">
                    <span>I alt</span>
                    <span>{totalPrice.toLocaleString()} kr.</span>
                </div>
            </div>

            <button className="btn-add checkout-btn" onClick={handleOrder}>Accepter ordre</button>
        </div>
    );
}

export default Checkout;