import { getAllCharactersReq } from "../api/api";
import React, { useState, useEffect, useContext } from "react";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  IconButton,
  Typography,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useNavigate } from "react-router";
import { FavoritesContext } from "../FavoritesContext";

export const Characters = () => {
  const [characters, setCharacters] = useState([]);
  const { favorites, addFavorites, deleteFavorites, isFavorite } =
    useContext(FavoritesContext);
  let navigate = useNavigate();

  const refreshData = () => {
    getAllCharactersReq().then((data) => {
      setCharacters(data);
    });
  };

  useEffect(refreshData, []);

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "row", overflow: "auto" }}>
        {characters.map((character) => (
          <Card key={character._id} sx={{ minWidth: 300, mr: 2 }}>
            <CardMedia
              sx={{ height: 140 }}
              image={character.image}
              title="character"
            ></CardMedia>
            <CardContent>
              <Typography>{character.name}</Typography>
            </CardContent>
            <CardActions>
              <Button
                onClick={() => {
                  navigate(`/characters/${character._id}`);
                }}
                size="small"
                variant="contained"
                sx={{ color: "black", bgcolor: "yellow" }}
              >
                Learn more!
              </Button>
              <IconButton>
                <FavoriteIcon
                  sx={{
                    color: isFavorite(character._id, character.name)
                      ? "yellow"
                      : "black",
                  }}
                  onClick={
                    isFavorite(character._id, character.name)
                      ? () => deleteFavorites(character.name)
                      : () => addFavorites(character._id, character.name)
                  }
                  fontSize="medium"
                />
              </IconButton>
            </CardActions>
          </Card>
        ))}
      </Box>
    </>
  );
};
