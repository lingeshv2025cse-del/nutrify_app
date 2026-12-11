require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

mongoose.connect(process.env.MONGO_URI)
.then(()=>
{
    console.log("atlas database connected");
    const port = process.env.PORT || 3000;
    app.listen(port,()=>
    {
        console.log(`server is running on port ${port}`)
    })
})
.catch((err)=>
{
    console.log(err)
})