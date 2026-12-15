import React from "react";

import { Link } from "react-router-dom";

function PagesNotFound() {

    return (

        <div className="container text-center my-5 pt-5">
            <h1 className="display-1 fw-bold text-danger">404</h1>
            <h3>Page Not Found</h3>
            <Link to={"/"} className="btn btn-primary mt-3">Back to Home</Link>
        </div>

    )

}

export default PagesNotFound;