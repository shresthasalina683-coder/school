const students = [];

export const getAll = (req, res) =>{
   const query = req.query;
   console.log(query);

    res.status(200).json({
    message: "student fetched",
    success: true,
    date: students,
   });
};

export const getById = (req, res, next) =>{

   const {id} = req.params;

   const student = students.find((student) => student._id === Number(id));

   if(!student){
// res.status(404).json({
//     message: "student not found",
//     success: true,
//     date:null,
//    });
next({
   message: "student not found",
   statusCode: 404,
});
   return;
};

res.status(200).json({
   message: "student by id ${id} fetched",
    success: true,
    date:null,
});
};

export const create = (req, res) =>{
   
const {name,rollno} = req.body

students.push({
   name,
  rollno,
   createdAt:Date.now(),
   _id: students.length +1,
})

   res.status(201).json({
    message: "student created",
    success: true,
    date:students[students.length - 1],
   });
};

export const update = (req, res) =>{
  
      const {id} = req.params;

      const {name,rollno} = req.body

      const index = students.findIndex((student) => student._id === Number(id));

      if(index === -1){
         res.status(404).json({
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

      res.status(200).json({
message: "student updated",
    success: true,
    date:students[index],
         });

};

export const remove = (req, res) => {

const {id} = req.params;
      const index = students.findIndex((student) => student._id === Number(id));

      if(index === -1){
res.status(404).json({
message: "student not found",
    success: false,
    date:null
         });
         return
      }

   students.slice(index,1);
   res.status(200).json({
      message: "student deleted",
    success: true,
    date:null
   });
};