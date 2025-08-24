import { Grid, Typography, Card, CardContent } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getActivities } from "../services/api";

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  const fetchActivities = async () => {
    try {
      const response = await getActivities();
      const data = Array.isArray(response) ? response : response.data;
      setActivities(data ?? []);
    } catch (error) {
      console.error(error);
      setActivities([]);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <Grid container spacing={2}>
      {Array.isArray(activities) &&
        activities.map((activity) => (
          <Grid xs={12} sm={6} md={4} key={activity.id}>
            <Card
              sx={{ cursor: "pointer", p: 2 }}
              onClick={() => navigate(`/activities/${activity.id}`)}
            >
              <CardContent>
                <Typography variant="h6">{activity.type}</Typography>
                <Typography>Duration: {activity.duration} min</Typography>
                <Typography>Calories: {activity.caloriesBurned}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
    </Grid>
  );
};

export default ActivityList;
