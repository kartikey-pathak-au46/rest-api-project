const express = require("express");
const app = express();
const userRoutes = require("./routes/users");
const logger = require("./middleware/logger");

app.use(express.json());
app.use(logger);
app.use("/users", userRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    error: err.message || "Internal Server Error",
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
