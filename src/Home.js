import React from "react";

const Home = () => {

    return (
      <>  <>
        <header>
            <nav className="navbar navbar-expand-lg navbar-light py-0">
                <div className="container">
                    <a className="navbar-brand py-0" href="https://duaba.co.uk">
                        <img src="assets/img/logo_duaba.svg" className="duaba-fluid" />
                        <a href="https://duaba.co.uk/user/login" className="request-top">Request a delivery</a>
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarText"
                        aria-controls="navbarText"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarText">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 custom-space-nav">
                            <li className="nav-item">
                                <a className="nav-link fw-500 f16-size active" aria-current="page" href="https://duaba.co.uk">
                                    Home
                                </a>
                            </li>
                            <li className="nav-item px-3">
                                <a className="nav-link fw-500 f16-size" href="https://duaba.co.uk/service">
                                    Why Duaba
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fw-500 f16-size" href="https://duaba.co.uk/contact">
                                    Contact us
                                </a>
                            </li>
                            <li className="nav-item px-3">
                                <a className="nav-link fw-500 f16-size" href="https://duaba.co.uk/restaurant">
                                    Restaurant
                                </a>
                            </li>
                        </ul>
                        <div className="nav-item">
                            <a
                                className="text-decoration-none fw-500 f16-size text-gray"
                                href="https://duaba.co.uk/user/login"
                            >
                                Login
                            </a>
                            <a
                                className="text-decoration-none signup-btn ms-3"
                                href="https://duaba.co.uk/user/register"
                            >
                                Sign Up <img src="assets/img/arrow-orange.svg" className="img-fluid" />
                            </a>
                        </div>
                    </div>
                </div>
            </nav>
        </header><section className="banner-wrapper py-70">
                <div className="container">
                    <div className="row align-items-center reverse-column">
                        <div className="col-lg-6">
                            <div className="banner-text">
                                <div className="d-flex align-items-center gap-2">
                                    <span>
                                        <img src="assets/img/line1 (1).png" alt="" className="line-img" />
                                    </span>
                                    <h5 className="text-yellow dancing-font">Ship it</h5>
                                </div>
                                <h1 className="fw-600">Simplify Your Life with Our Trusted Delivery Solutions</h1>
                                <p className="f20-size fw-400 mb-4 opacity8">
                                    Order from one of our partners or arrange shipping of your own items through our efficient
                                    courier fleet. It’s a convenient way to move your stuff around town!
                                </p>
                                <a
                                    href="https://duaba.co.uk/user/login"
                                    className="btn-theme anchor-btn"
                                    type="button"
                                >
                                    Order Now <img src="assets/img/arrow-orange.svg" alt="" />
                                </a>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="banner-img">
                                <img src="assets/img/Banner Image.png" className="img-fluid" />
                            </div>
                        </div>
                    </div>
                </div>
            </section><section className="trusted-wrapper py-70">
                <div className="container">
                    <div className="row text-center">
                        <div className="col-12 mb-3">
                            <div className="trusted-head">
                                <h1 className="text-capitalize fw-600 mb-0">Our trusted partners</h1>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="trusted-inner py-4 d-flex justify-content-center gap-5 align-items-center">
                                <img src="assets/img/uber-eats.svg" className="img-fluid" />
                                <img src="assets/img/just-eat-seeklogo.svg" className="img-fluid" />
                                <img src="assets/img/deliveroo-logo.svg" className="img-fluid" />
                            </div>
                            <hr />
                        </div>
                    </div>
                </div>
            </section><section className="solution-wrapper">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="d-flex align-items-center gap-2">
                                <span>
                                    <img src="assets/img/line1 (1).png" alt="" className="line-img" />
                                </span>
                                <h5 className="text-yellow dancing-font">Why Duaba</h5>
                            </div>
                        </div>
                    </div>
                    <div className="trusted-text d-flex align-items-center justify-content-between mb-5">
                        <h2 className="text-gray fw-600 mb-0">Duaba Your Faster Local Shipping Solution</h2>
                        <a href="https://duaba.co.uk/service" className="btn-theme anchor-btn" type="button">
                            Learn More <img src="assets/img/arrow-orange.svg" alt="" />
                        </a>
                    </div>
                    <div className="row align-items-center mt-4">
                        <div className="col-lg-6">
                            <div className="trusted-img">
                                <img src="assets/img/delivery-img.png" className="img-fluid" />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="trusted-head">
                                <p className="text-gray">
                                    That’s why Duaba is your go-to choice for all your local shipping needs. Our expedited
                                    delivery service ensures your packages reach their destination faster than ever before,
                                    saving you valuable time. We take pride in providing dedicated customer service,
                                    ensuring that your experience with us is seamless and personalized.
                                </p>
                                <ul>
                                    <li className="f20-size fw-600 text-gray opacity8">
                                        Shipping around town faster with expedited delivery
                                    </li>
                                    <li className="f20-size fw-600 text-gray opacity8">
                                        Dedicated customer service for you
                                    </li>
                                </ul>
                                <hr className="my-5 break_hr" />
                                <div className="client-count">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div>
                                            <h3 className="mb-0 text-yellow fw-600">50K</h3>
                                            <p className="mb-0 f18-size fw-600 text-gray">Happy Customers</p>
                                        </div>
                                        <div>
                                            <h3 className="mb-0 text-yellow fw-600">150K</h3>
                                            <p className="mb-0 f18-size fw-600 text-gray">Deliveries completed</p>
                                        </div>
                                        <div>
                                            <h3 className="mb-0 text-yellow fw-600">10+</h3>
                                            <p className="mb-0 f18-size fw-600 text-gray">Years Experience</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section><section className="courier-wrapper py-70 my-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-sm-12">
                            <img src="assets/img/trusted_couriers.png" className="img-fluid courier-img" alt="" />
                        </div>
                        <div className="col-lg-6 col-sm-12">
                            <div className="d-flex align-items-center heading-common gap-2">
                                <span>
                                    <img src="assets/img/line1 (1).png" alt="" className="line-img" />
                                </span>
                                <h5 className="text-yellow dancing-font">Trusted, safe couriers</h5>
                            </div>
                            <h2 className="fw-600 text-gray">Your parcel safety comes first. When sending parcels, we ensure they are looked after during transit. To prevent any issues, we check the label and instructions before setting off and let you monitor the status of your package as it transits. Need more security? Get some insurance against any damage or loss for your comfort.</h2>
                            <a href="https://duaba.co.uk/user/login" className="btn-theme anchor-btn" type="button">
                                Ship Now <img src="assets/img/arrow-orange.svg" alt="" />
                            </a>
                        </div>
                        <div className="col-lg-5 col-sm-12">
                            <h2 className="fw-600 text-gray opacity8">Great delivery rates</h2>
                            <ul>
                                <li className="f20-size fw-600 text-gray opacity8">
                                    Get your parcel delivered at the lowest price
                                </li>
                                <li className="f20-size fw-600 text-gray opacity8">
                                    Reliable delivery from experienced drivers
                                </li>
                                <li className="f20-size fw-600 text-gray opacity8">
                                    Satisfaction is guaranteed
                                </li>
                            </ul>
                            <a href="https://duaba.co.uk/user/login" className="btn-theme anchor-btn" type="button">
                                Order Now <img src="assets/img/arrow-orange.svg" alt="" />
                            </a>
                        </div>
                        <div className="col-lg-7 col-sm-12">
                            <img src="assets/img/great_delivery_rates.png" className="img-fluid" alt="" />
                        </div>
                    </div>
                </div>
            </section>
            <footer className="footer-wrapper">
                <div className="container">
                    <div className="footer-section">
                        <img src="assets/img/logo_duaba_white.svg" alt="Duaba Logo" className="footer-logo" />
                        <p>Duaba helps the things you care about reach their final destination. Get fast, local courier services direct through our website or app.</p>
                    </div>
                </div>
                <footer className="footer-section">
                    <div className="footer-container">
                        <div className="footer-content">
                            <div className="footer-row">
                                <div className="footer-column">
                                    <h5>About Us</h5>
                                    <ul className="footer-list">
                                        <li><a href="#">Our Story</a></li>
                                        <li><a href="#">Careers</a></li>
                                        <li><a href="#">Press</a></li>
                                    </ul>
                                </div>
                                <div className="footer-column">
                                    <h5>Services</h5>
                                    <ul className="footer-list">
                                        <li><a href="#">Delivery Solutions</a></li>
                                        <li><a href="#">Courier Services</a></li>
                                        <li><a href="#">Parcel Delivery</a></li>
                                    </ul>
                                </div>
                                <div className="footer-column">
                                    <h5>Support</h5>
                                    <ul className="footer-list">
                                        <li><a href="#">Help Center</a></li>
                                        <li><a href="#">Contact Us</a></li>
                                        <li><a href="#">Privacy Policy</a></li>
                                    </ul>
                                </div>
                                <div className="footer-column">
                                    <h5>Follow Us</h5>
                                    <div className="social-icons">
                                        <a href="#"><i className="fab fa-facebook-f"></i></a>
                                        <a href="#"><i className="fab fa-twitter"></i></a>
                                        <a href="#"><i className="fab fa-instagram"></i></a>
                                        <a href="#"><i className="fab fa-linkedin-in"></i></a>
                                    </div>
                                    <h5 className="newsletter-heading">Newsletter</h5>
                                    <form className="newsletter-form">
                                        <input type="email" className="newsletter-input" placeholder="Enter your email" />
                                        <button type="submit" className="newsletter-button"><i className="fas fa-envelope"></i></button>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className="container">
                            <p>&copy; 2024 Duaba. All rights reserved.</p>
                        </div>
                    </div>
                    <div className="container">
                        <p>&copy; 2024 Duaba. All rights reserved.</p>
                    </div>

                </footer></footer></>



</>
);


};
export default Home ;