const mongoose = require('mongoose')

const expenseSchema = new mongoose.Schema(
    {
        title:
        {
            type:String,
            required:true
        },
        amount:
        {
            type: Number,
            required:true
        }
    }
)

const Tracker = mongoose.model("Tracker", expenseSchema)

module.exports = Tracker