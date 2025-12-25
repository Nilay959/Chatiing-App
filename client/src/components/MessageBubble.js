const MessageBubble = ({ message, isMine }) => {
  return (
    <div
      className={`max-w-[70%] px-4 py-2 rounded-lg text-sm ${
        isMine
          ? "ml-auto bg-mongoGreen text-black"
          : "mr-auto bg-zinc-200 dark:bg-[#202c33] text-zinc-900 dark:text-white"
      }`}
    >
      {message.text}
    </div>
  );
};

export default MessageBubble;
