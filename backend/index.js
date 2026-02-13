//import
const express=require("express")
require("./connection")
var stuModel=require("./model/student")
var cors=require('cors')


//initialize
const app=express()

//middle var
app.use(express.json())
app.use(cors())


//api creation
app.get('/',(req,res)=> {
    res.send('Hello Everyone')
})

app.get('/sample',(req,res)=> {
    res.send('Trial api')
})

//add
app.post('/add',(req,res)=>{
    stuModel(req.body).save()
    res.send("data added")
})

//view
app.get('/view',async(req,res)=> {
    const data=await stuModel.find()
    res.send(data)
})

//delete
app.delete('/remove/:id',async(req,res)=>{
    await stuModel.findByIdAndDelete(req.params.id)
    res.send("data deleted")                 
})

//update
app.put('/update/:id',async(req,res)=>{
    await stuModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("data Updated")
})

//port setting
app.listen(3005,()=>{
    console.log('Server is running on http://localhost:3005')
})