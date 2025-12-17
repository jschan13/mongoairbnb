const Home = require('../models/home');
const Favourite = require('../models/favourite');
const {getDB} = require('../utils/databaseUtil');
const {ObjectId}=require("mongodb")

const db=require("../utils/databaseUtil");
const { error } = require('console');


exports.getHomes= (req,res,next)=>
{
   Home.fetchAll().then(registeredHomes=>{
  res.render('store/home-list',{
  registeredHomes:registeredHomes,pageTitle:'Homes List',currentPage:'home'
})
})
  }


exports.getBookings= (req,res,next)=>
{
  res.render('store/bookings',{
  pageTitle:'My Bookings',currentPage:'bookings'
})
  }



  exports.getFavouriteList= (req,res,next)=>
{
  Favourite.getFavourites().then(favourites=>{
    favourites=favourites.map(fav=>fav.houseId)
     Home.fetchAll().then(registeredHomes=>{
      //console.log(favourites,registeredHomes);
      const favouriteHomes =registeredHomes.filter(home=>favourites.includes(home._id.toString()));
      res.render('store/favourite-list',{
      favouriteHomes:favouriteHomes,
        pageTitle:'My Favourites',
        currentPage:'favourites'
      })
      });
   })
    }
  
  
  
  


exports.postAddToFavourite= (req,res,next)=>
{
 const homeId=req.body.id;
 const fav=new Favourite(homeId)
  fav.save().then(result=>{
  console.log("fav added",result);
  }).catch(err=>{
  console.log("Error",err)
}).finally(()=>{
  res.redirect("/favourites");
})
  
    }     



exports.postRemoveFromFavourite= (req,res,next)=>
{
  const homeId=req.params.homeId;
 console.log("in postremove",homeId)
  Favourite.deleteById(homeId).then(result=>{
  console.log("fav Removed",result);
  }).catch(err=>{
  console.log("Error",err)
}).finally(()=>{
  res.redirect("/favourites");
})
 }     












exports.getIndex= (req,res,next)=>
{
  Home.fetchAll().then(registeredHomes=>{
  res.render('store/index',{
  registeredHomes:registeredHomes,pageTitle:'airbnb Home',currentPage:'index'
})
})
  }
    
    
    


exports.getHomeDetails= (req,res,next)=>
{
  const homeId=req.params.homeId;
  //console.log("homeId",homeId);
    
  Home.findById(homeId).then(home=>
  {
 
    if(!home){
      console.log("Home details not found");
      res.redirect('/homes');
    }
    else{

    //console.log("Home details found",home);
    res.render('store/home-detail',{
      
      home:home,
      pageTitle:'Home Details',
      currentPage:'Home'

  })
}
    })  
  }
  
