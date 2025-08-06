import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { socket } from "./AuthSlice";
import { addMessage } from "./Messages";

const useSocketMessageListener = () => {
  const dispatch = useDispatch();
  console.log(socket)

  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (message) => {
      dispatch(addMessage(message));
    };

    socket.on("send-message", handleNewMessage);

    return () => {
      socket.off("send-message", handleNewMessage);
    };
  }, [dispatch]);
};

export default useSocketMessageListener;
