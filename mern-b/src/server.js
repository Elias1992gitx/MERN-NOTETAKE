import express from "express";
import notesRoutes from "./routes/notesRoutes.js";

const app = express();

app.use("/api/notes", notesRoutes);

app.listen(5001, () => {
  console.log("server started on port: 5001");
});

/*
status code
1XX -> information
2XX -> success 
3xx -> redirection
4XX -> client errors
5xx -> server errors
*/
