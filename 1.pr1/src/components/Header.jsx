
function Header() {
    return (
        <header>
            <div className="logo">
                <img
                    src="https://www.bmw.in/content/dam/bmw/common/images/logo-icons/BMW/BMW_Grey-Colour_RGB.svg.asset.1756199978277.svg"
                    alt="BMW Logo"
                />
            </div>

            <nav className="navigation">
                <p>All Models</p>
                <p>Electric</p>

                <select defaultValue="shop">
                    <option value="shop">Visit Online Shop</option>
                    <option value="buy">Buy New Vehicle</option>
                    <option value="configure">Configure Your Own</option>
                    <option value="offers">Current Offers</option>
                    <option value="connected">BMW Connected Drive Store</option>
                </select>

                <select defaultValue="more">
                    <option value="more">More BMW</option>
                    <option value="about">About BMW</option>
                    <option value="services">BMW Services</option>
                </select>
            </nav>

            <div className="icons">
                <i className="fa-regular fa-circle-user"></i>
                <i className="fa-solid fa-cart-shopping"></i>
                <i className="fa-regular fa-heart"></i>
                <i className="fa-solid fa-location-dot"></i>
            </div>
        </header>
    );
}

export default Header;
