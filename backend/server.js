import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());

app.get("/api/weather", async (req, res) => {
    try {
        const city = req.query.city;
        const countryCode = 34;
        const apiKey = process.env.API_KEY;

        if (!city) {
            return res.status(400).json({ error: "Ciudad requerida" });
        }

        const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)},${countryCode}&limit=1&appid=${apiKey}`;

        const geoResponse = await fetch(geocodeURL);
        const geoData = await geoResponse.json();

        if (!geoData.length) {
            return res.status(404).json({ error: "Ciudad no encontrada" });
        }

        const { lat, lon } = geoData[0];

        const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        res.json(weatherData);

    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});