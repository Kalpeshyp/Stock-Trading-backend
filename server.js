require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3002;
const HoldingsModel = require("./model/HoldingsModel");
const PositionsModel = require("./model/PositionsModel");
const OrdersModel = require("./model/OrdersModel");
const session = require("express-session");
const passport = require("./config/Passport");
const authRoutes = require("./routes/AuthRoute");
const connectDB = require("./config/MongoDB");
const User = require("./model/UserModel");
const isAuth = require("./middlewares");

const flash = require("connect-flash");
const holdingsRouter = require("./routes/Holdings");
const positionRoute = require("./routes/PositionRoute");
const ordersRouter = require("./routes/OrdersRoute");

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Api call successfull");
});

app.use(
  session({
    secret: "trading_secret",
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(passport.initialize());
app.use(passport.session());
app.use(flash());
app.use("/auth", authRoutes);

connectDB();
app.use("/", holdingsRouter);

app.use("/",positionRoute);

app.post("/",ordersRouter);

app.listen(PORT, (req, res) => {
  console.log(`app run on port ${PORT}`);
});
