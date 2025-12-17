const Home = require('../models/home');


exports.getAddHome=(req,res,next)=>
{
  res.render('host/edit-home',{pageTitle:'Add New Home',currentPage:'addHome',
     editing:false

  })
    
}


exports.getEditHome=(req,res,next)=>
{
  const homeId=req.params.homeId;
  const editing=req.query.editing==='true';

  Home.findById(homeId).then(home=>
    {
      if(!home)
      {
        console.log("Home not found");
        return res.redirect('/host/host-home-list');
      }
      res.render('host/edit-home',{
        home:home,
        pageTitle:'Edit your  Home',currentPage:'host-homes', editing:editing
  })
  })
    
}



exports.postAddHome=(req,res,next)=>
{
  const{houseName,price,location,rating,photoUrl,description}=req.body;
 const home=new Home(houseName,price,location,rating,photoUrl,description);
 home.save().then(()=>{
  console.log("home saved successfully");
 })
   res.redirect('/host/host-home-list');
}




exports.getHostHomes= (req,res,next)=>
{
    Home.fetchAll().then(registeredHomes=>{
  res.render('host/host-home-list',{
  registeredHomes:registeredHomes,pageTitle:'Host Homes List',currentPage:'host-homes'
})
})
  }



exports.postEditHome=(req,res,next)=>
{
  const{id,houseName,price,location,rating,photoUrl,description}=req.body;
 const home=new Home(houseName,price,location,rating,photoUrl,description,id);
console.log("before Updated Home",home); 
 home.save().then(result=>{
  console.log(result);
 })

 res.redirect('/host/host-home-list')
}

exports.postDeleteHome=(req,res,next)=>
{
  const homeId=req.params.homeId;
  //console.log("Deleting Home with id:",homeId);
  Home.deleteById(homeId).then(()=>{
    res.redirect('/host/host-home-list');
          }).catch(error=>{
         
            console.log("error in deleting",error);
          
        })
  
  }


