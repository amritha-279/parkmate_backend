const jwt = require("jsonwebtoken");
const User = require("../Models/UserModel");

/* 🔑 Sign JWT */
const signToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRETKEY,
    {
      expiresIn: process.env.JWT_EXPIRES,
    }
  );
};

/* 🧾 Signup */
exports.signup = async (req, res) => {
  try {
    const newUser = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      passwordConfirm: req.body.passwordConfirm,
      role: req.body.role,
    });

    const token = signToken(newUser._id);

    res.status(201).json({
      status: "Success",
      token,
      data: {
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* 🔐 Login */
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      status: "Fail",
      message: "Please provide email and password",
    });
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.correctPassword(password, user.password))) {
    return res.status(401).json({
      status: "Fail",
      message: "Invalid email or password",
    });
  }

  const token = signToken(user._id);

  res.status(200).json({
    status: "Success",
    token,
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    },
  });
};

/* 👥 Get all users (admin use) */
exports.getAllUsers = async (req, res) => {
  const users = await User.find();

  res.status(200).json({
    status: "Success",
    length: users.length,
    users,
  });
};
