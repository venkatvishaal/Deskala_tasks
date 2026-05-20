const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const sequelize = require("./config/db");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/students", require("./routes/sroute"));
sequelize
  .sync()
  .then(() => {
    console.log("Database Connected");
    app.listen(process.env.PORT, () => {
      
        console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.log(err));
