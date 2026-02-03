import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

const CardComponent = ({ title, desc }) => {
  return (
    <Card sx={{ maxWidth: 345, margin: "20px auto" }}>
      <CardContent>
        <Typography variant="h5">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {desc}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default CardComponent;
