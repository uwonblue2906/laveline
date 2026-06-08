const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");
const port = 3000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const db = require("./models");
db.sequelize
  .authenticate()
  .then(() => console.log("Database berhasil tersambung"))
  .catch((err) => console.log(err));
app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

const orderRoutes = require("./routes/order.routes");
app.use("/orders", orderRoutes);

const userRoutes = require("./routes/user.routes");
app.use("/users", userRoutes);

const serviceRoutes = require("./routes/service.routes");
app.use("/services", serviceRoutes);

const paymentRoutes = require("./routes/payment.routes");
app.use("/payments", paymentRoutes);

const uploadRoutes = require("./routes/upload.routes");
app.use("/upload", uploadRoutes);
