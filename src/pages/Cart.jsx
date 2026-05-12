import { useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { removeItem } from "../redux/cartSlice";

function Cart() {

  const cart = useSelector((state) => state.cart.cart);
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const totalPrice = cart.reduce((sum, bike) => sum + bike.price, 0);

  return (
    <div className="cart-container">
      <h1>Din kurv</h1>

      {cart.length === 0 ? (
        <p className="cart-empty">Din kurv er tom!</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((bike, index) => (
              <div key={index} className="cart-item">
                <img src={bike.image} alt={bike.name} />
                <div className="cart-item-info">
                  <h2>{bike.name}</h2>
                  <p>{bike.brand}</p>
                  <p>{bike.color}</p>
                </div>
                <div className="cart-item-right">
                  <p className="cart-item-price">{bike.price} kr.</p>
                  <button
                    className="btn-remove"
                    onClick={() => dispatch(removeItem((bike.id)))}
                  >
                    Fjern
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <span>(<strong>{cart.length}</strong> cykler i alt)</span>
            <span>{totalPrice.toLocaleString()} kr.</span>
            <button onClick={() => navigate("/checkout")}>
              Forsæt til betaling
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
