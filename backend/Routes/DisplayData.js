const express = require('express')
const router = express.Router()

router.post("/displaydata",(req,res) =>{
    // console.log(global.foodCategory);
    // console.log(global.food_items);

    try{
        res.send([global.food_items,global.foodCategory])
        // res.send([])
        
    }catch(error){
        console.error( error.message);
      res.send("Server Error " +error.message);
    }
    
});
router.get('/displaydata', (req,res)=>{
  res.json({data: "ok"});
})
module.exports = router;