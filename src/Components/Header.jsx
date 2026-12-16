// import React from 'react'
// import { Link } from 'react-router-dom'
// import Navbar from 'react-bootstrap/Navbar'
// import Container from 'react-bootstrap/Container'
// import Nav from 'react-bootstrap/Nav'
// import Badge from 'react-bootstrap/Badge'
// import { useSelector, useDispatch } from 'react-redux'
// import { searchMovie } from '../redux/slices/movieSlice'
// import { FaFilm, FaHeart, FaTicketAlt } from 'react-icons/fa'

// function Header({ insideproduct }) {

//     const userWishlist = useSelector(state => state.WishlistReducer)

//     const dispatch = useDispatch()

//     return (

//         <Navbar expand="lg" className="fixed-top" style={{ backgroundColor: '#151515' }}>
//             <Container>
//                 <Navbar.Brand>
//                     <Link to="/" className="text-danger fw-bold text-decoration-none fs-3"> <FaFilm /> CINEBOOK</Link>
//                 </Navbar.Brand>
//                 <Navbar.Toggle aria-controls="basic-navbar-nav" />
//                 <Navbar.Collapse id="basic-navbar-nav">
//                     <Nav className="ms-auto">
//                         {insideproduct &&
//                             <input onChange={e => dispatch(searchMovie(e.target.value))}
//                                 type="text" className="form-control me-4" placeholder="Search movies..." />
//                         }
//                         <Link to={"/"} className="text-light text-decoration-none fw-bold ms-4 mt-2">HOME</Link>
//                         <Link to={"/wishlist"} className="text-light text-decoration-none fw-bold ms-4 mt-2">
//                             <FaHeart className="text-danger" /> Wishlist
//                             <Badge bg="danger" className="ms-1">
//                                 {userWishlist?.length}</Badge>
//                         </Link>
//                         <Link to={"/my-bookings"} className="text-light text-decoration-none fw-bold ms-4 mt-2"><FaTicketAlt /> My Bookings </Link>
//                     </Nav>

//                 </Navbar.Collapse>

//             </Container>

//         </Navbar>

//     )

// }

// export default Header

import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from 'react-bootstrap/Navbar'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Badge from 'react-bootstrap/Badge'
import { useSelector, useDispatch } from 'react-redux'
import { searchMovie } from '../redux/slices/movieSlice'
import { FaFilm, FaHeart, FaTicketAlt } from 'react-icons/fa'

function Header({ insideproduct }) {

    const userWishlist = useSelector(state => state.WishlistReducer)

    const dispatch = useDispatch()

    return (

        <Navbar expand="lg" className="fixed-top" style={{ backgroundColor: '#151515' }}>

            <Container>

                <Navbar.Brand>
                    <Link to="/" className="text-danger fw-bold text-decoration-none fs-3">
                        <FaFilm /> CINEBOOK
                    </Link>
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />

                <Navbar.Collapse id="basic-navbar-nav">

                    <Nav className="ms-auto">

                        {insideproduct &&
                            <input
                                onChange={e => dispatch(searchMovie(e.target.value))}
                                type="text"
                                className="form-control me-4"
                                placeholder="Search movies..."
                                style={{width:"220px",height:"38px"}}
                            />
                        }

                        <Link to="/" className="text-light text-decoration-none fw-bold ms-4 mt-2">
                            HOME
                        </Link>

                        <Link to="/wishlist" className="text-light text-decoration-none fw-bold ms-4 mt-2">
                            <FaHeart className="text-danger" /> Wishlist

                            <Badge bg="danger" className="ms-1">
                                {userWishlist?.length}
                            </Badge>
                        </Link>

                        <Link to="/my-bookings" className="text-light text-decoration-none fw-bold ms-4 mt-2">
                            <FaTicketAlt /> My Bookings
                        </Link>

                    </Nav>

                </Navbar.Collapse>

            </Container>

        </Navbar>

    )

}

export default Header