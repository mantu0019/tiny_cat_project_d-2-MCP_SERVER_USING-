import app from "./src/app"
import connectToDB from "./src/config/database"
 connectToDB()


 const prot = process.env.PORT || 5000


app.listen(prot,()=>{
    console.log("server is running on port 3000")
})

