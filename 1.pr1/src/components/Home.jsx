function VehicleCard({ name, image, category, isNew }) {
    return (
        <article className="vehicle-card">

            <div className="vehicle-info">

                <div className="vehicle-tags">
                    <span>{category}</span>
                    {isNew && <span className="new-tag">New</span>}
                </div>

                <h3>{name}</h3>
                <p>Models</p>

            </div>

            <div className="vehicle-image">
                <img src={image} alt={name} />
            </div>

            <div className="vehicle-footer">
                <span>Electric</span>
            </div>

        </article>
    );
}

function Home() {

    const vehicles = [
        {
            id: 1,
            name: "iX1 LWB",
            category: "SUV",
            isNew: true,
            image: "./src/assets/bmw.png",
        },
        {
            id: 2,
            name: "i7",
            category: "Sedan",
            isNew: true,
            image: "./src/assets/i7.png",
        },
        {
            id: 3,
            name: "i5",
            category: "Sedan",
            isNew: false,
            image: "./src/assets/i5.png",
        },
        {
            id: 4,
            name: "i5 LWB",
            category: "Sedan",
            isNew: true,
            image: "./src/assets/lwb.png",
        },
        {
            id: 5,
            name: "BMW iX",
            category: "SUV",
            isNew: false,
            image: "./src/assets/ix.png",
        },
    ];

    return (
        <section className="home">

            {/* Sidebar */}

            <aside className="home-main">

                <h2>Categories</h2>

                <div className="categories">
                    <div>SUV</div>
                    <div>Sedan</div>
                    <div>Coupe</div>
                    <div>Convertible</div>
                </div>

                <h2>Series</h2>

                <div className="serie">
                    <div>X</div>
                    <div>7</div>
                    <div>5</div>
                    <div>4</div>
                    <div>3</div>
                    <div>2</div>
                </div>

                <h2>Drivetrain variants</h2>

                <div className="drivetrain">
                    <div>100% Electric</div>
                    <div>Plug-in-Hybrid</div>
                    <div>Petrol</div>
                    <div>Diesel</div>
                </div>

                <h2>BMW M</h2>

                <div className="bmw">
                    <img src="bmw_m.png" alt="BMW M" />
                </div>

                <h2>Price</h2>

                <div className="price">
                    <label>
                        From:
                        <input type="number" placeholder="Min price" />
                    </label>

                    <label>
                        Up To:
                        <input type="number" placeholder="Max price" />
                    </label>
                </div>

                <h2>Further categories</h2>

                <div className="color">
                    <div>Concept cars</div>
                    <div>Protection Cars</div>
                </div>

            </aside>

            {/* Vehicle Section */}

            <main className="right-main">

                <h2 className="section-title">
                    <span>ϟ</span>
                    Full electric ({vehicles.length})
                </h2>

                <div className="card-grid">

                    {vehicles.map((vehicle) => (
                        <VehicleCard
                            key={vehicle.id}
                            {...vehicle}
                        />
                    ))}

                </div>

            </main>

        </section>
    );
}

export default Home;