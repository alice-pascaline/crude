// const express = require("express");
// const bodyParser = require("body-parser");
// const db = require("./db");
// const port=3000
// const app = express();

// // middleware
// app.set("view engine", "ejs");
// app.use(express.static("public"))
// app.use(bodyParser.urlencoded({ extended: false }));

// app.get("/create",(req,res)=>{
//     res.render("create"); 
     
// })
// app.post("/create",(req,res)=>{
//     const{names,password}=req.body
//     const sql="INSERT INTO users (names,password) VALUES(?,?)"
//     db.query(sql,[names,password],(err)=>{
//         if(err){ 
//             console.log(err)
//             return res.send("error")
//         }
//     res.redirect("read")
   
      

//     })
// })

// app.get("/read", (req, res) => {
//   db.query("SELECT * FROM users", (err, results) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).send("Database error");
//     }
//     res.render("read" , { users: results });
  
//   });
 
// });
  
// app.get("/edit/:id",(req,res)=>{
//   const mysql="SELECT* FROM users where id=?";
//   const id=req.params.id
//   db.query(mysql,[id],(err,result)=>{
//     if(err){
//       console.log(err)
//       res.send(err)
//     }
//     res.render("update",{user:result[0]});
//   })
// })


// app.post("/update/:id", (req, res) => {
//   const { names, password } = req.body;

//   if (password && password.trim() !== "") {
//     // update both name and password
//     db.query(
//       "UPDATE users SET names=?, password=? WHERE id=?",
//       [names, password, req.params.id],
//       (err) => {
//         if (err) throw err;
//         res.redirect("/read");
        
//       }
//     );
//   } else {
//     // update only name, keep old password
//     db.query(
//       "UPDATE users SET names=? WHERE id=?",
//       [names, req.params.id],
//       (err) => {
//         if (err) throw err;
//         res.redirect("/read");
//       }
      
//     );
//   }
// });


// // DELETE
// app.get("/delete/:id", (req, res) => {
//   db.query(
//     "DELETE FROM users WHERE id = ?",
//     [req.params.id],
//     err => {
//       if (err) throw err;
//       res.redirect("/read");
//     }
//   );
// });

// app.listen(port, () => {
//   console.log(`Server running on port http://localhost:${port}`);
// });

const express = require("express");
const bodyParser = require("body-parser");
const userController=require("./controllers/userController")
const validateUser=require("./controllers/middlewares/validateUser")
const port=3000
const app = express();
// middleware
app.set("view engine", "ejs");
app.use(express.static("public"))
app.use(bodyParser.urlencoded({ extended: false }));
//routes
app.get("/",userController.getUsers);
app.get("/create",userController.showCreateForm);
app.post("/create",validateUser,userController.createUser)
app.get("/edit/:id",userController.showEditForm);
app.post("/edit/:id",validateUser,userController.updateUser);
app.get("/delete/:id",userController.deleteUser);
//server
app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});