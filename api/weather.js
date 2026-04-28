export default async function handler(req, res) {
    try {
      const city = req.query.city;
      const apiKey = process.env.API_KEY;
      const countryCode = 34;
  
      if (!city) {
        return res.status(400).json({ error: "Ciudad requerida" });
      }
  
      const geoURL =
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)},${countryCode}&limit=1&appid=${apiKey}`;
  
      const geoRes = await fetch(geoURL);
      const geoData = await geoRes.json();
  
      if (!geoData.length) {
        return res.status(404).json({ error: "Ciudad no encontrada" });
      }
  
      const { lat, lon } = geoData[0];
  
      const weatherURL =
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;
  
      const weatherRes = await fetch(weatherURL);
      const weatherData = await weatherRes.json();
  
      res.status(200).json(weatherData);
  
    } catch (error) {
      res.status(500).json({ error: "Error interno" });
    }
  }