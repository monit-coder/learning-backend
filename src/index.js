// require('dotenv').config({path: './.env'});  it will work
import dotenv from 'dotenv'; 
import connectDB from './db/index.js';
import app from './app.js';
dotenv.config({ path: './.env' }); // better syntex  

const PORT = process.env.PORT || 8000
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MONGODB db connection error:", error);
  });



/*
( async ()=>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        app.on("error", (err) => {
            console.error("ERROR: ", err);
            throw err;
        }); 

        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        }
    } catch (error) {
        console.error("ERROR: ", error);
        throw error;
    }
})();

*/