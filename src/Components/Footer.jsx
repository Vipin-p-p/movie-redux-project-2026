import React from 'react'
import { Link } from 'react-router-dom'
import { FaFilm, FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa'

function Footer() {

    return (
        <div className="container-fluid text-light p-5 mt-5" style={{ backgroundColor: '#151515' }}>
            <div className="row">
                <div className="col-lg-5">
                    <h3 className="text-danger fw-bold"><FaFilm /> CINEBOOK</h3>
                    <p> Your favourite movies, your favourite seats. Book your cinema experience with CineBook.</p>
                </div>
                <div className="col-lg-3">
                    <h5 className='text-danger'>Quick Links</h5>
                    <p><Link to={"/"} className="text-light text-decoration-none">Home</Link></p>
                    <p><Link to={"/wishlist"} className="text-light text-decoration-none">Wishlist</Link></p>
                    <p><Link to={"/my-bookings"} className="text-light text-decoration-none">My Bookings</Link></p>
                </div>
                <div className="col-lg-4">
                    <h5 className='text-danger'>Follow Us</h5>
                    <div className="d-flex gap-4 fs-4">
                        <FaInstagram />
                        <FaFacebook />
                        <FaTwitter />
                    </div>
                </div>
            </div>
            <hr />
            <div className="text-center">
                <p>Copyright © 2026 CineBook. All Rights Reserved.</p>
            </div>
        </div>

    )

}

export default Footer