const mongo=require('mongodb')
const MongoClient=mongo.MongoClient;

const MONGO_URL="mongodb+srv://root:root@cluster0.mpothsl.mongodb.net/?appName=Cluster0"

let _db
const mongoConnect=(callback)=>{
MongoClient.connect(MONGO_URL).then(client=>
{
  
  callback()
  _db=client.db('airbnb')
}).catch(err=>
{
console.log("error while connecting to mongo",err)
})
}


const getDB=()=>{
  return _db
  if(!_db)
  {
    throw new Error("Mongo not connected")
  }
} 

exports.mongoConnect=mongoConnect;
exports.getDB=getDB;