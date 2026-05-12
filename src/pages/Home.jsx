import { NavLink } from "react-router";

function Home() {
    return (
        <div className="home-container">
            <div className="home-hero">
                <h1>Velkommen til BikeShop 🚴</h1>
                <p>Find din perfekte landevejs cykel!</p>
                <NavLink to="/shop" className="home-cta">Se vores udvalg</NavLink>
            </div>

            <div className="home-features">
                <div className="feature-card">
                    <h3>Premium Brands</h3>
                    <p>Vi har de bedste brands — Trek, Specialized, Bianchi og flere</p>
                </div>
                <div className="feature-card">
                    <h3>Gratis fragt</h3>
                    <p>Gratis fragt på alle ordre over 10.000 kroner</p>
                </div>
                <div className="feature-card">
                    <h3>Bygget færdigt</h3>
                    <p>Hver cykel er samlet og serviceret inden levering</p>
                </div>
            </div>
        </div>
    );
}

export default Home;