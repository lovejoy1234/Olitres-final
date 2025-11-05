import React from "react";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const Home = () => {
  return (
    <Container className="mt-4">
      <h1 className="text-center mb-4">Welcome to Recipe Finder 🍲</h1>
      <p className="text-center text-muted">
        Discover, create, and share your favorite recipes with ease!
      </p>

      <Row className="mt-5">
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="Recipes"
            />
            <Card.Body>
              <Card.Title>Find Recipes</Card.Title>
              <Card.Text>
                Browse through a wide variety of delicious recipes and cooking
                ideas.
              </Card.Text>
              <Button variant="primary" href="/recipe">
                Explore Recipes
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="Ingredients"
            />
            <Card.Body>
              <Card.Title>Manage Ingredients</Card.Title>
              <Card.Text>
                Keep track of all your ingredients for a better cooking
                experience.
              </Card.Text>
              <Button variant="success" href="/ingredient">
                View Ingredients
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
              alt="Favorites"
            />
            <Card.Body>
              <Card.Title>Save Favorites</Card.Title>
              <Card.Text>
                Mark your favorite recipes so you can easily find them later.
              </Card.Text>
              <Button variant="warning" href="/favorite">
                View Favorites
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
