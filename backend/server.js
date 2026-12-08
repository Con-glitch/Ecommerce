require('dotenv').config()
const express = require('express')
const connectDb = require('./database/db')
const cors = require('cors')
const cookieParser = require("cookie-parser")
// const passport = require('passport')
const passport = require('./passport')
const {MongoStore} = require('connect-mongo');
const session = require('express-session')
const manualAuthRoutes = require("./routes/manualauth")
const googleAuthRoutes = require('./routes/authRoute')
const productRoutes = require('./routes/productsRoute')

const app = express()

// adding a cors origin
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods:'GET, POST, PUT, DELETE',
}))

app.use(express.json())
app.use(cookieParser()); // ✅ Use cookie-parser

// setup session
app.use(session({
    secret: process.env.SESSION_SECRET || "fallback_secret",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI, // Store sessions in MongoDB
        collectionName: "sessions",
        ttl: 10 * 24 * 60 * 60 //expires after 10 days
    }),
    cookie: { 
        secure: false,// in production set to true to prevent man-in-the-middle attack
        maxAge: 24 * 60 * 60 * 1000 // expires in 24 hours
    }
}))

app.use(passport.initialize());
app.use(passport.session());

connectDb()

app.use("/auth", manualAuthRoutes)
app.use("/auth", googleAuthRoutes)
app.use( "/",productRoutes)
const PORT = 8080
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})