import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {

    const image = movie.posterURL ||  movie.posterUrl ||  movie.image;

    return (

        <Card className="h-100 shadow">
            <Card.Img variant="top" src={image} alt={movie.title} style={{ height: "300px", objectFit: "cover" }} />
            <Card.Body className="text-center">
                <Card.Title>{movie.title}</Card.Title>
                <Link to={`/view/${movie.id}`}>
                    <Button variant="danger" className="w-100"> View Details</Button>
                </Link>
            </Card.Body>
        </Card>

    );

}

export default MovieCard;