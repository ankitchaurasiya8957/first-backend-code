// fundamental of javascript 
 //  arrays and objects
 // functions return 
 // async js coding 
 // foreach map filter find indexOf

 // map ; array me koi ek naya value add krke dusre array me rkhta h jo foreach nhi krta h  -
 //apne diye hue array se ek aur array create krna chahte ho to waha map use kr skte h 
//  var arr = [1,2,3,4];


//  [13 , 14,15,16];


// var ans =  arr.map(function (val){

//     return val*5; 
//  });

// console.log(ans);


// var arr = [1,2,2,3,4];
//  let ans =  arr.find(function (val){
//  })

//  console.log(ans);



 // objects

 // something that has written in key value pairs in culry brackats that is knows as objects.

//  var  obj = {
//     name : "Ankit",
//     age = 22

//  }

//  obj.age = 35;

//  function abcd(){
//     return  12;
//  }
       
//  var ans = abcd();

//  console.log(ans);



 // line by line code chle isey kahte h synchronous



 // jo bhi code async nature ka ho  use side stack main bhejdo and agle codeko chalao jo bhi sync nature ka ho jab bhi sara slyn code chal jaye tab check kro ki async code coplete hua ya nhi and agr wo complete hu ho to usey main stack me  chala do 

//  async function  abcd(){

//     var ap = await fetch(`https://randomuser.me/api/`);
//     var ans = await ap.json();
// await chalega hi nhi jb se fetch nhi hoga 

//     console.log(ans.results[0].name);
//  }



//  abcd();
//https://meet.google.com/nae-htbv-fvp


//routing 

//attribute routing -> 

//conventional routing -> 
 

//callback ky hota h 
 //callback means when a function is  called inside another function is knoown as call back 


 //syntax 
//  function username(OTP_Request, callback){
//     console.log("your otp has sent on your registerd email" + OTP_Request );
//     callback();
//  }

//  function show(){
//     console.log("event will be comming soon ");

//  }



//  function college(BCA , show){
//     console.log("The depart name is " + BCA);
//     show();
//  }




console.log("your server is started")



const express = require('express')
const app = express()
const port = 4000


app.get('/', (req, res) => {
  res.send('yoor server has been started ')
})


app.get('/facebook', (req, res) => {
  res.send('This is the facebook page ')
})


app.get('/login' , (req, res) =>{
res.send('<h1> please login at coder</h1.>')
})

app.get('/about' , (req,res) =>{
   console.log("this is about section datas");
   
})
app.listen(port, () => {
  console.log(`example app listen port on ${port}`)
})

// app.post('/' ,function(req,res){
//    console.log(" this is the post method of express");
//  res.send(" the server send respond")  
// }
// )
