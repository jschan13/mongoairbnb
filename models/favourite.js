const Home = require('../models/home');
const Favourite = require('../models/favourite');
const {getDB} = require('../utils/databaseUtil');
const {ObjectId}=require("mongodb")

const db=require("../utils/databaseUtil");
const { error } = require('console');
//let registeredHomes=[];
module.exports=class Favourite{


  constructor(houseId){
    this.houseId=houseId;
   
  }





   save(){
     const db= getDB() 
     return db.collection('favourites').findOne ({houseId:this.houseId}).then(existingFav=>{
      if(!existingFav){  
     return db.collection('favourites').insertOne(this);
      }
      return Promise.resolve()
    });
      
     }
      





  static getFavourites(){
   const db=getDB();
  return db.collection("favourites").find().toArray();
    
  }




   static deleteById(delHomeId){
        const db=getDB();
  
  return db.collection('favourites').deleteOne({houseId:delHomeId});
   }    
}