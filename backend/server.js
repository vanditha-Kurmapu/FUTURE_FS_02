const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.listen(5000, () => console.log("Server running on port 5000"));

// DB connection
mongoose.connect("mongodb://localhost:27017/crm")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// routes
const leadRoutes = require("./routes/leadRoutes");
app.use("/api/leads", leadRoutes);


app.get("/", (req, res) => {
  res.send("CRM API Running");
});

app.listen(5000, () => console.log("Server running on port 5000"));