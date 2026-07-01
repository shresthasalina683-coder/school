const teachers = [];

export const getAll = (req, res) =>{
   const query = req.query;
   console.log(query);

    res.status(200).json({
    message: "teacher fetched",
    success: true,
    date: teachers,
   });
};

export const getById = (req, res) =>{

   const {id} = req.params;

   const teacher = teachers.find((teacher) => teacher._id === Number(id));

   if(!teacher){
res.status(404).json({
    message: "teacher not found",
    success: true,
    date:null,
   });
   return;
};
   
   

res.status(200).json({
   message: "teacher by id ${id} fetched",
    success: true,
    date:null,
});
};


export const create = (req, res) =>{
   
const {name,subject} = req.body

teachers.push({
   name,
  subject,
   createdAt:Date.now(),
   _id: teachers.length +1,
})

   res.status(201).json({
    message: "teacher created",
    success: true,
    date:teachers[teachers.length - 1],
   });
};

export const update = (req, res) =>{
  
      const {id} = req.params;

      const {name,subject} = req.body

      const index = teachers.findIndex((teacher) => teacher._id === Number(id));

      if(index === -1){
         res.status(404).json({
message: "teacher not found",
    success: false,
    date:null
         });
         return
      }

      teachers[index] = {
         ...teachers[index],
         name,
         subject
      };

      res.status(200).json({
message: "teacher updated",
    success: true,
    date:teachers[index],
         });

};

export const remove = (req, res) => {

const {id} = req.params;
      const index = teachers.findIndex((teacher) => teacher._id === Number(id));

      if(index === -1){
res.status(404).json({
message: "teacher not found",
    success: false,
    date:null
         });
         return
      }

   teachers.slice(index,1);
   res.status(200).json({
      message: "teacher deleted",
    success: true,
    date:null
   });
};