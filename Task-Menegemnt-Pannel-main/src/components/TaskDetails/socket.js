import { io } from "socket.io-client";

const socket = io("https://taskapi.nirmaltaskmanager.com"); // Backend URL

export default socket;
