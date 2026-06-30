import http from "http";
import express from "express";
import studentRoutes from "./routes/student.routes.js"
import teacherRoutes from "./routes/teacher.routes.js"

//creating express app instance
const app = express();


//*creating http server
const server = http.createServer(app);

app.use(express.json());


//ip -> 198.168.1.1:1112

app.get("/", (req, res) => {
    res.send("<h1>School Management</h1>");
});

//using routes
app.use("/students", studentRoutes);
app.use("/teachers", teacherRoutes);
   




server.listen(8081, 'localhost', ()=>{
    //127.0.0.1
    console.log(`Server is running at http://localhost:8081`);
    console.log("press ctrl+c to close the server");
});


