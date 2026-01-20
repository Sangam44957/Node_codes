/*create an instance of the emitemitter named "percentage". Now create and emit an event named "calculate" to calculate the percentage of teh stident for 5 subjects.
pass 5 parameters inside the listener. first paramente should be the name of the studnet and rest 5 parameter shiiyld the subjects math physics chemistry evs pel. 
after calculationg the percentage , store the data in the text file. raise the event  for 3 students*/


import { EventEmitter } from "events";
import fs from 'fs'
const percentage = new EventEmitter();
percentage.on('calculate',(name,maths, phy, chem, evs, pel) =>{
    const total = maths+phy+chem+evs+pel;
    const percent = total/500*100;
    const result = `Name: ${name}, Percent: ${percent}%\n`
    fs.appendFile('results.txt',result,(err)=>{
        if(err){
            console.log("hhhh")
        }
        else{console.log('fine')}
    })
})

percentage.emit('calculate','Amit',45,67,68,99,66);
percentage.emit('calculate','At',46,66,78,99,16);
percentage.emit('calculate','it',35,97,88,69,56);