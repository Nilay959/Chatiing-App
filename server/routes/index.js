const express = require("express");
const router = express.Router();

const {
  printHelloWorld,
  registerUserData,
  loginUserData,
  getAllUsers,
  addFriend,
  searchUsers,
  getMyFriends,

  // 👉 CHAT CONTROLLERS
  createConversation,
  sendMessage,
  getMessages,
} = require("../controller/index");

const {
  jwtAuthMidlleware,
} = require("../midlleawares/index");

/* ===========================
   BASIC & AUTH ROUTES
=========================== */

router.get("/", jwtAuthMidlleware, printHelloWorld);
router.post("/register", registerUserData);
router.post("/login", loginUserData);

/* ===========================
   USER & FRIEND ROUTES
=========================== */

router.get("/users", jwtAuthMidlleware, getAllUsers);
router.get("/search", jwtAuthMidlleware, searchUsers);
router.post("/add-friend", jwtAuthMidlleware, addFriend);
router.get("/friends", jwtAuthMidlleware, getMyFriends);

/* ===========================
   CHAT ROUTES 🔥
=========================== */

// create or get conversation
router.post(
  "/conversations",
  jwtAuthMidlleware,
  createConversation
);

// send message
router.post(
  "/messages",
  jwtAuthMidlleware,
  sendMessage
);

// get messages of a conversation
router.get(
  "/messages/:conversationId",
  jwtAuthMidlleware,
  getMessages
);

module.exports = router;
