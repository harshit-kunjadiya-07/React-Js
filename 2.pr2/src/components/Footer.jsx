function Footer() {

    return (
        <>
            <footer className="bg-dark text-white pt-5 pb-3 mt-5">
                <div className="m-4">

                    <div className="row g-4">
                        <div className="col-md-4">
                            <h4 className="text-info mb-3">
                                Web Academy
                            </h4>
                            <p className="text-white-50">
                                Welcome to Web Academy. We provide quality
                                education in web development, programming,
                                and modern website designing.
                            </p>
                        </div>

                        <div className="col-md-2">
                            <h5 className="mb-3">Quick Links</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2">
                                    <a href="/" className="text-white-50 text-decoration-none">
                                        Home
                                    </a>
                                </li>
                                <li className="mb-2">
                                    <a href="/about" className="text-white-50 text-decoration-none">
                                        About Us
                                    </a>
                                </li>
                                <li className="mb-2">
                                    <a href="/courses" className="text-white-50 text-decoration-none">
                                        Courses
                                    </a>
                                </li>
                                <li className="mb-2">
                                    <a href="/feedback" className="text-white-50 text-decoration-none">
                                        Feedback
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className="col-md-3">
                            <h5 className="mb-3">Our Courses</h5>

                            <ul className="list-unstyled text-white-50">
                                <li className="mb-2">HTML & CSS</li>
                                <li className="mb-2">JavaScript</li>
                                <li className="mb-2">React JS</li>
                                <li className="mb-2">Node JS</li>
                                <li className="mb-2">C++ Programming</li>
                            </ul>
                        </div>

                        <div className="col-md-3">
                            <h5 className="mb-3">Contact Us</h5>
                            <p className="text-white-50 mb-2">
                                <strong className="text-white">Address:</strong>
                                <br />
                                Surat, Gujarat, India
                            </p>
                            <p className="text-white-50 mb-2">
                                <strong className="text-white">Email:</strong>
                                <br />
                                info@webacademy.com
                            </p>
                            <p className="text-white-50 mb-2">
                                <strong className="text-white">Phone:</strong>
                                <br />
                                +91 98765 43210
                            </p>
                        </div>
                    </div>

                    <hr className="border-secondary mt-4" />

                    <div className="row align-items-center">
                        <div className="col-md-6 text-center text-md-start">
                            <p className="text-white-50 mb-2">
                                Follow Us:
                                <a href="https://www.facebook.com/" className="text-info text-decoration-none ms-3">
                                    Facebook
                                </a>
                                <a href="https://www.instagram.com/" className="text-info text-decoration-none ms-3">
                                    Instagram
                                </a>
                                <a href="https://www.github.com/" className="text-info text-decoration-none ms-3">
                                    Github
                                </a>
                            </p>
                        </div>

                        <div className="col-md-6 text-center text-md-end">
                            <p className="text-white-50 mb-0">
                                © 2026 Web Academy. All Rights Reserved.
                            </p>
                        </div>
                    </div>
                </div>

            </footer>
        </>
    )
}

export default Footer;