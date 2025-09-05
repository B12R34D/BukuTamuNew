require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const { bukutamuRoutes } = require("./routes/bukutamuRoutes");
const { izinRoutes } = require("./routes/izinRoutes");
const { logger } = require("./middleware/logger");
const app = express();
const PORT = 3000 || process.env.PORT;
const apiRouter = express.Router();
const routes = express.Router();

apiRouter.get("/view/buku", (req, res) => {
  const filePath = path.join(__dirname, "..", "htmlbukutamu", "index.html");
  res.sendFile(filePath);
});

apiRouter.get("/view/izin", (req, res) => {
  const filePath = path.join(__dirname, "..", "htmlbukutamu", "izin.html");
  res.sendFile(filePath);
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  res.send("here is the response");
});

app.get("/hello", async (req, res) => {
  res.send("hello");
});

// buku tamu routes
app.use("/bukutamu", bukutamuRoutes);

// izin routes
app.use("/izin", izinRoutes);

app.post('/bukutamu', (req, res) => {
  try {
    // Mendapatkan data buku tamu dari body permintaan
    const { name, phone, institution, purpose, meeting_with, date, time_in, time_out } = req.body;

    // Membuat ID unik menggunakan uuid
    const bukuTamuId = uuidv4();

    // Lakukan operasi penyimpanan data ke database menggunakan ID unik ini
    // ...

    // Mengembalikan respons dengan ID buku tamu yang dihasilkan
    res.status(201).json({ bukutamuId });
  } catch (error) {
    console.error('Error adding buku tamu:', error);
    res.status(500).json({ error: 'Failed to add buku tamu' });
  }
});

// routes middleware
app.use(logger);

// Routes
app.use("/api", apiRouter);

// /api/users
apiRouter.use("/bukutamu", bukutamuRoutes);
apiRouter.use("/izin", izinRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.all("*", async (req, res) => {
  res.json({
    message: "Routes you're looking is not found",
  });
});

app.listen(PORT, () => console.log("Server ready on port:", PORT));
