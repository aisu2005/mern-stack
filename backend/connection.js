const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://aiswaryak2005:aiswaryak@cluster0.xnsaue7.mongodb.net/kmct?appName=Cluster0")
.then(()=> {
    console.log('connected!')
})
.catch((err)=>{
    console.log(err)
})
