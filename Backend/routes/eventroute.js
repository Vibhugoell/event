const express = require('express');
const router = express.Router();
// let events = require('../Data/event');
const fs=require('fs');
const path=require('path');


const filePath=path.join(__dirname,"../Data/Events.json");

function getevent(){
    if(!fs.existsSync(filePath))return [];
    const data=fs.readFileSync(filePath,"utf-8");
    return data?JSON.parse(data):[];
}

function saveEvent(events){
    fs.writeFileSync(filePath, JSON.stringify(events,null,2));
}

router.get('/', (req, res) => {
    let events=getevent();

    if(req.query.name){
        const name=req.query.name.toLowerCase();
        events=events.filter(e=>e.name.toLowerCase().includes(name));
    }

    if(req.query.date){
        events=events.filter(e=>e.date===req.query.date);
    }
    res.json(events);
});

router.get('/:id', (req, res) => {
    
    const events=getevent();
    const event = events.find(e=>e.id===parseInt(req.params.id, 10));
    if(event){
        res.json(event);
    }
    else{
        res.status(404).json({message:"Event not found"});
    }
});

router.post('/',(req,res)=>{
    let events=getevent();
    const newEvent={
        id:events.length? events[events.length-1].id+1:1,
        name:req.body.name,
        date:req.body.date
    };
    events.push(newEvent);
    saveEvent(events);
    res.json(newEvent);
});
module.exports=router;