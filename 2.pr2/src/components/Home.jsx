
function Home() {
    return (
        <>
            <div id="carouselExampleCaptions" className="carousel slide">

                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>

                <div className="carousel-inner">

                    <div className="carousel-item active">
                        <img
                            src="./public/my.png"
                            className="d-block w-100 carousel-img"
                            alt="First slide"
                        />
                        <div className="carousel-caption d-none d-md-block">
                            <h5>Harshit K. H.</h5>
                            <p className="fs-4">Frontend Devloper.</p>
                        </div>
                    </div>

                    <div className="carousel-item">
                        <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRORm2EkPgJMjB0aHNnGg0Q6SsLFVxXAdqUv_kt2qIjJb50FMqHVAr_o_mh&s=10"
                            className="d-block w-100 carousel-img"
                            alt="Second slide"
                        />
                        <div className="carousel-caption d-none d-md-block">
                            <h5>Second slide label</h5>
                            <p>Some representative placeholder content for the second slide.</p>
                        </div>
                    </div>

                    <div className="carousel-item">
                        <img
                            src="https://images.hdqwalls.com/wallpapers/code-syntax-dark-minimal-4k-mr.jpg"
                            className="d-block w-100 carousel-img"
                            alt="Third slide"
                        />
                        <div className="carousel-caption d-none d-md-block">
                            <h5>Third slide label</h5>
                            <p>Some representative placeholder content for the third slide.</p>
                        </div>
                    </div>

                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>

                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>

                

            </div>
        </>
    );
}

export default Home;
