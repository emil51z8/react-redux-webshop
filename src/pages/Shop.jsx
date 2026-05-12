import { useSelector, useDispatch } from "react-redux";
import { addItem, removeItem } from "../redux/cartSlice";
import emondasl5 from "../images/emonda_sl5.avif";
import specializedsl7 from "../images/specialized_sl7.webp";
import giantpropel from "../images/giantpropel.jpg";
import cannondale from "../images/cannondale.png";
import bianchi from "../images/bianchi.jpg";
import cervelo from "../images/cervelo.webp";

function Shop() {


  const cart = useSelector((state) => state.cart.cart);
  const dispatch = useDispatch();

  const bikes = [
    { id: 1, name: "Trek Émonda SL 5", brand: "Trek", price: 8999, weight: "7.2 kg", color: "Blue", image: emondasl5 },
    { id: 2, name: "Specialized Tarmac SL7", brand: "Specialized", price: 11499, weight: "6.8 kg", color: "Gloss Red", image: specializedsl7 },
    { id: 3, name: "Giant Propel Advanced 2", brand: "Giant", price: 6799, weight: "7.9 kg", color: "Carbon Blue", image: giantpropel },
    { id: 4, name: "Cannondale SuperSix EVO", brand: "Cannondale", price: 9299, weight: "7.1 kg", color: "Matte White", image: cannondale },
    { id: 5, name: "Bianchi Oltre XR4", brand: "Bianchi", price: 12999, weight: "6.9 kg", color: "Celeste Green", image: bianchi },
    { id: 6, name: "Cervélo R5", brand: "Cervélo", price: 10499, weight: "6.7 kg", color: "Gloss Black", image: cervelo },
  ];

  return (
    <div className="shop-container">
      <h1>Bike Shop</h1>
      <p className="cart-count"> <strong>{cart.length}</strong> cykler i kurven</p>
      <div className="bike-grid">
        {bikes.map(bike => (
          <div key={bike.id} className="bike-card">
            <h2>{bike.name}</h2>
            <p>Brand: {bike.brand}</p>
            <p className="bike-price">{bike.price} kr.</p>
            <p>Vægt: {bike.weight}</p>
            <p>Farve: {bike.color}</p>
            <img src={bike.image} alt={bike.name} />
            <div className="bike-buttons">
              <button className="btn-add" onClick={() => dispatch(addItem(bike))}>Tilføj til kurv</button>
              <button className="btn-remove" onClick={() => dispatch(removeItem(bike.id))}>Fjern</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;