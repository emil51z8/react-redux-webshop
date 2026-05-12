import { NavLink, Outlet } from 'react-router-dom';

export default function NavBar() {
    return (
        <>
            <nav>
                <span className="nav-brand">🚴 BikeShop</span>
                <NavLink to="/">Forside</NavLink>
                <NavLink to="/Shop">Shop</NavLink>
                <NavLink to="/Cart">Kurv</NavLink>
            </nav>

            <Outlet />
        </>
    )
}