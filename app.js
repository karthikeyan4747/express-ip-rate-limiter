const express = require("express");
const app = express();

const limit = 5;
const window = 60*1000;
const hits = new Map();

app.get("/hit",(req,res)=>{
    const ip = req.ip;
    const now = Date.now();

    if(!hits.has(ip)){
        hits.set(ip,{count:1, starttime: now});
        return res.json({message:"Request allowed",remaining: 4})
    }

    const data = hits.get(ip);

    if(now - data.starttime > window){
        hits.set(ip,{count:1 , starttime:now});
        return res.json({message:"request allowed", remaining: 4});
    }

    if(data.count >= limit){
        return res.status(429).json({
            message:"Limit is 5 per minute lil bro"
        })
    }

    data.count++;
    hits.set(ip,data);

    res.json({
        message:"request allowed",
        count:limit - data.count
    })


})


app.listen(3000,()=>{
    console.log("Server running at http://localhost:3000");
})