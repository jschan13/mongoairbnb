const path=require('path')
const express=require("express");
const storeRouter=require("./routes/storeRouter")
const hostRouter=require("./routes/hostRouter")
const rootDir=require("./utils/pathUtil");

const errorsControllers=require("./controllers/errors");
const {mongoConnect} = require('./utils/databaseUtil');

const app=express();

app.set('view engine','ejs');

app.set('views','views');
const PORT=3000;
mongoConnect(()=>{
 // console.log(client);
  
  app.listen(PORT,()=>{
  console.log(`server running on address http://localhost:${PORT}`);
});

})




app.use(express.static(path.join(rootDir,'public')))

app.use(storeRouter);
app.use("/host",hostRouter);
app.use(express.urlencoded());

app.use(errorsControllers.pageNotFound);