import http from "http";
import express from "express";

//creating express app instance
const app = express();

const teachers = [];

const students = [];

//*creating http server
const server = http.createServer(app);

app.use(express.json());
   

//ip -> 198.168.1.1:1112

app.get("/", (req, res) => {
    res.send("<h1>School Management</h1>");
});

//crud teachers
app.get("/teachers", (req, res) =>{
   const query = req.query;
   console.log(query);


 res.json({
    message: "teachers fetched",
    success: true,
    date:teachers,
   });
});

//get by id
app.get("/teachers/:id", (req, res) =>{
   // res.send("<h1>All product</h1>");
const {id} = req.params;

   const teacher = teachers.find((teacher) => teacher._id === Number(id));

   if(!teacher){
res.json({
    message: "teacher by id fetched",
    success: true,
    date:null,
   });
   return;
}

res.json({
   message: "teacher by id ${id} fetched",
    success: true,
    date:null,
});
});

app.post("/teachers", (req, res) =>{
   // res.send("<h1>Product created</h1>");
 const {name,department} = req.body

teachers.push({
   name,
 department,
   createdAt:Date.now(),
   _id: teachers.length +1,
})

   res.json({
    message: "teacher created",
    success: true,
    date:users[teachers.length - 1],
   });
});

//update
app.put("/teachers/:id", (req, res) =>{
   // res.send("<h1>Product updated</h1>");
const {id} = req.params;

      const {name,department} = req.body

      const index = teachers.findIndex((teacher)=> teacher._id === Number(id));

      if(index === -1){
         res.json({
message: "teacher not found",
    success: false,
    date:null
         });
         return
      }

      teachers[index] = {
         ...teachers[index],
         name,
         department
      };

      res.json({
message: "teachers updated",
    success: true,
    date:teachers[index],
         });

});


//delete
app.delete("/teachers/:id", (req, res) => {
   // res.send("<h1>Product Deleted</h1>");
//const id = req.params.id;
const {id} = req.params;
      const index = teachers.findIndex((teacher) => teacher._id === Number(id));

      if(index === -1){
res.json({
message: "teacher not found",
    success: false,
    date:null
         });
         return
      }

   teachers.slice(index,1);
   res.json({
      message: "teacher deleted",
    success: true,
    date:null
   });
});



//crud student
app.get("/students", (req, res) =>{
   const query = req.query;
   console.log(query);


 res.json({
    message: "students fetched",
    success: true,
    date:students,
   });
});

app.get("/students/:id", (req, res) =>{
const {id} = req.params;

   const student = students.find((student) => student._id === Number(id));

   if(!student){
res.json({
    message: "student by id fetched",
    success: true,
    date:null,
   });
   return;
}

res.json({
   message: "student by id ${id} fetched",
    success: true,
    date:null,
});
});

app.post("/students", (req, res) =>{
 const {name,rollno} = req.body

students.push({
   name,
 rollno,
   createdAt:Date.now(),
   _id: students.length +1,
})

   res.json({
    message: "student created",
    success: true,
    date:users[students.length - 1],
   });
});

//update
app.put("/students/:id", (req, res) =>{
const {id} = req.params;

      const {name,rollno} = req.body

      const index = students.findIndex((student)=> student._id === Number(id));

      if(index === -1){
         res.json({
message: "student not found",
    success: false,
    date:null
         });
         return
      }

      students[index] = {
         ...students[index],
         name,
rollno
      };

      res.json({
message: "students updated",
    success: true,
    date:students[index],
         });

});


//delete
app.delete("/students/:id", (req, res) => {
//const id = req.params.id;
const {id} = req.params;
      const index = students.findIndex((student) => student._id === Number(id));

      if(index === -1){
res.json({
message: "student not found",
    success: false,
    date:null
         });
         return
      }

   students.slice(index,1);
   res.json({
      message: "student deleted",
    success: true,
    date:null
   });
});


server.listen(8081, 'localhost', ()=>{
    //127.0.0.1
    console.log(`Server is running at http://localhost:8081`);
    console.log("press ctrl+c to close the server");
});


