const GoogleStrategy = require("passport-google-oauth20").Strategy;
const passport = require("passport");
const User = require("./models/UserModel");


passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/auth/google/callback",
      scope: ["profile", "email"],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({ email: profile.emails[0].value });

        if (!user) {
          user = new User({
            googleId: profile.id,
            name: profile.name.familyName + " " + profile.name.givenName,
            email: profile.emails[0].value,
            profilePic: profile.photos[0].value,
            role: "admin" || "user",
          });
          console.log(user)

          await user.save();
        } else if (!user.googleId) {
          // User registered manually before, update their Google ID
          user.googleId = profile.id;
          user.profilePic = profile.photos[0].value;
          console.log(user)
          await user.save();
        }


        return done(null, user); // 🔹 Moved done() inside try block
      } catch (error) {
        return done(error, null);
      }
    }
  )
);


passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user); // Attach the fresh user object to req.user
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;
