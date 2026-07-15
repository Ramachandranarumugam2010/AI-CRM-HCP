import { useEffect, useState } from "react";
import api from "../api/client";

import {
    Grid,
    Card,
    CardContent,
    Typography,
    CircularProgress,
    Box
} from "@mui/material";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

function Dashboard() {

    const [stats, setStats] = useState(null);

    useEffect(() => {
        loadStats();
    }, []);

    async function loadStats() {

        try {

            const response = await api.get("/dashboard/stats");

            setStats(response.data);

        } catch (error) {

            console.error(error);

        }

    }

    if (!stats) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                height="70vh"
            >

                <CircularProgress />

            </Box>

        );

    }

    return (

        <Box>

            <Typography
                variant="h4"
                gutterBottom
                fontWeight="bold"
            >
                CRM Dashboard
            </Typography>


            <Grid
                container
                spacing={3}
                sx={{ mb: 4 }}
            >

                <Grid size={{ xs: 12, md: 4 }}>

                    <Card elevation={4}>

                        <CardContent>

                            <Typography
                                variant="h6"
                                color="text.secondary"
                            >
                                Total HCPs
                            </Typography>

                            <Typography
                                variant="h3"
                                fontWeight="bold"
                            >
                                {stats.total_hcps}
                            </Typography>

                        </CardContent>

                    </Card>

                </Grid>


                <Grid size={{ xs: 12, md: 4 }}>

                    <Card elevation={4}>

                        <CardContent>

                            <Typography
                                variant="h6"
                                color="text.secondary"
                            >
                                Total Interactions
                            </Typography>

                            <Typography
                                variant="h3"
                                fontWeight="bold"
                            >
                                {stats.total_interactions}
                            </Typography>

                        </CardContent>

                    </Card>

                </Grid>


                <Grid size={{ xs: 12, md: 4 }}>

                    <Card elevation={4}>

                        <CardContent>

                            <Typography
                                variant="h6"
                                color="text.secondary"
                            >
                                Total Visits
                            </Typography>

                            <Typography
                                variant="h3"
                                fontWeight="bold"
                            >
                                {stats.total_visits}
                            </Typography>

                        </CardContent>

                    </Card>

                </Grid>

            </Grid>


            <Card elevation={4}>

                <CardContent>

                    <Typography
                        variant="h6"
                        gutterBottom
                    >
                        Specialty Distribution
                    </Typography>

                    <ResponsiveContainer
                        width="100%"
                        height={350}
                    >

                        <BarChart
                            data={stats.specialties}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                            />

                            <XAxis
                                dataKey="specialty"
                            />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="count"
                                fill="#1976d2"
                                radius={[6, 6, 0, 0]}
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </CardContent>

            </Card>

        </Box>

    );

}

export default Dashboard;