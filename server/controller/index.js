const bcrypt = require("bcrypt");
const { generateToken } = require("../midlleawares/index");

const User = require("../model/index");
const Conversation = require("../model/conversation");
const Message = require("../model/message");

/* ===========================
   BASIC TEST ROUTE
=========================== */
async function printHelloWorld(req, res) {
  return res.json({
    message: "Hello World",
    token: req.jwtPayload,
  });
}

/* ===========================
   AUTH CONTROLLERS
=========================== */
async function registerUserData(req, res) {
  const { username, email, password } = req.body;

  if (!username)
    return res.status(400).json({ message: "Please enter username" });
  if (!email)
    return res.status(400).json({ message: "Please enter email" });
  if (!password)
    return res.status(400).json({ message: "Please enter password" });

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      userId: newUser._id,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
}

async function loginUserData(req, res) {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = generateToken(
      { id: user._id, email: user.email },
      "1h"
    );

    res.status(200).json({ token });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
}

/* ===========================
   USER & FRIENDS
=========================== */
async function getAllUsers(req, res) {
  try {
    const users = await User.find(
      { _id: { $ne: req.jwtPayload.id } },
      "username email"
    );
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
}

async function getMyFriends(req, res) {
  try {
    const user = await User.findById(req.jwtPayload.id)
      .populate("friends", "username email");

    if (!user)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json(user.friends);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch friends" });
  }
}

async function addFriend(req, res) {
  const userId = req.jwtPayload.id;
  const { friendId } = req.body;

  if (!friendId)
    return res.status(400).json({ message: "Friend ID required" });

  try {
    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ message: "User not found" });

    if (user.friends.includes(friendId))
      return res.status(400).json({ message: "Already friends" });

    user.friends.push(friendId);
    await user.save();

    res.status(200).json({ message: "Friend added successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to add friend" });
  }
}

async function searchUsers(req, res) {
  const { q } = req.query;

  if (!q) return res.json([]);

  try {
    const users = await User.find({
      username: { $regex: q, $options: "i" },
      _id: { $ne: req.jwtPayload.id },
    }).select("_id username email");

    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Search failed" });
  }
}

/* ===========================
   CHAT CONTROLLERS
=========================== */
async function createConversation(req, res) {
  const senderId = req.jwtPayload.id;
  const { receiverId } = req.body;

  let conversation = await Conversation.findOne({
    members: { $all: [senderId, receiverId] },
  });

  if (!conversation) {
    conversation = await Conversation.create({
      members: [senderId, receiverId],
    });
  }

  res.json(conversation);
}

async function sendMessage(req, res) {
  const sender = req.jwtPayload.id;
  const { conversationId, text } = req.body;

  const message = await Message.create({
    conversationId,
    sender,
    text,
  });

  res.json(message);
}

async function getMessages(req, res) {
  const messages = await Message.find({
    conversationId: req.params.conversationId,
  }).sort({ createdAt: 1 });

  res.json(messages);
}


/* ===========================
   EXPORTS
=========================== */
module.exports = {
  printHelloWorld,
  registerUserData,
  loginUserData,
  getAllUsers,
  addFriend,
  searchUsers,
  getMyFriends,
  createConversation,
  sendMessage,
  getMessages,
};
