const express = require('express')
const app = express()
const mongoose = require('mongoose')
const Tracker =require('./Schema');
const cors = require('cors')
app.use(cors());
app.use(express.json())
PORT = 5000

mongoose.connect('mongodb+srv://girijasec23_db_user:Training1Project@cluster0.6xmncos.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0').then(()=>
{
    console.log("connect to db")
}).catch((err)=>
{
    console.log(err)
})


app.post("/post",async(req,res)=>
{
    try {
        const {title,amount} = req.body;
        const NewExpense = new Tracker({
            title,
            amount
        })
        await NewExpense.save();
        res.json({messaage:"Expense created Successfully",expense:NewExpense})
    } catch (error) {
        res.send({message:"Error creating expense",error:error.messaage});
    }
})
 app.get("/get",async(req,res)=>
    {
      try{
        const expenses = await Tracker.find();
        res.json({expenses})
      }
      catch(error){
        res.json({message:"Error retreving expense"})
      }
    })

app.delete("/expense/:id",async(req,res)=>
{
    try {
        const { id } = req.params;
        await Tracker.findByIdAndDelete(id);
        res.json({message:"deleted successfully"})
    } catch (error) {
        res.json({message:error.message})
    }
})

app.listen(PORT,()=>
{
    console.log(`serving in ${PORT}`)
})

