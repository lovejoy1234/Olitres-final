import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Button } from "react-bootstrap";
import FavoriteTable from "../components/FavoriteTable";
import FavoriteModal from "../components/FavoriteModal";

const Favorite = () => {
  const [favorites, setFavorite] = useState([]);
  const [user, setUser] = useState([]);
  const [recipe, setRecipe] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedFavorite, setSelectedFavorite] = useState(null);

  const fetchData = async () => {
    const [favRes, userRes, recipeRes] = await Promise.all([
      axios.get("/api/favorite"),
      axios.get("/api/user"),
      axios.get("/api/recipe"),
    ]);
    setFavorite(favRes.data);
    setUser(userRes.data);
    setRecipe(recipeRes.data);
  };

  const handleSave = async (fav) => {
    if (fav.FavoriteID) {
      await axios.put(`/api/favorite/${fav.FavoriteID}`, fav);
    } else {
      await axios.post("/api/favorite", fav);
    }
    fetchData();
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/favorite/${id}`);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Container className="mt-4">
      <h2>Favorites</h2>
      <Button
        className="mb-3"
        onClick={() => {
          setSelectedFavorite(null);
          setShowModal(true);
        }}
      >
        + Add Favorite
      </Button>

      <FavoriteTable favorites={favorites} onDelete={handleDelete} />

      <FavoriteModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSave={handleSave}
        selectedFavorite={selectedFavorite}
        user={user}
        recipe={recipe}
      />
    </Container>
  );
};

export default Favorite;
