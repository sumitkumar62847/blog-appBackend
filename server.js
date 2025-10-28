const express = require("express");
const userRouter = require("./routes/user-routes");
const blogRouter = require("./routes/blog-routes");
require("./config/db");
const cors = require("cors");
require('dotenv').config();

const app = express();

app.use(cors({origin: [process.env.FRONTEND]}));
app.use(express.json());

app.use("/api/users", userRouter);
app.use("/api/blogs", blogRouter);


app.listen(process.env.PORT, () => {
  console.log("app started at 5001...")   
});
