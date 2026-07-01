import http from "http";
import express from "express";
import studentRoutes from "./routes/student.routes.js"
import teacherRoutes from "./routes/teacher.routes.js"

//creating express app instance
const app = express();


//*creating http server
const server = http.createServer(app);

//middleware
const middleware = (req,res,next)=>{
    console.log("middleware 1");
    next();
};

app.use(middleware);

 app.use((req,res,next)=>{
console.log("mid 2");
req.student = {
    name: "John Doe",
};
next()
 });

app.use((req,res,next) => {
    console.log("mid 3");
    console.log(req.student);
    if(req.student){
        next();
    }else{
       res.status(401).json({
   message:"Unauthorized. Access denied",
       });
    };
 });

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

app.use((err,req,res,next) => { 
   console.log("error handler");
   console.log(err);
   res.status(err?.statusCode ?? 500).json({
      message: err?.message ?? "something went wrong",
      success: false,
      data: null,
   });
});



