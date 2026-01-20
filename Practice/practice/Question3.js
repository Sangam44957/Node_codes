// Create an instance of the EventEmitter named "percentage" .Now Create and emit and event
//  named "calculate" to calculate the percentage of the student for 5 subjects 
// .pass 6 parameters inside the listener. First Parameter should be the name of the
//  student and rest 5 parameters should be the subjects -> Math,phy,chem,evs,pel .
//  After calculating the percentage store the data in a text file Raise the event for 3 students


import { EventEmitter } from "events";
import fs from "fs";   
const percentage = new EventEmitter();
percentage.on('calculate',(name,math,phy,chem,evs,pel)=>{
    const total = math + phy + chem + evs + pel;
    const percent = (total/500)*100;
    const result = `Name: ${name}, Percentage: ${percent}%\n`;
    fs.appendFile('results.txt', result, (err) => {
        if (err) {
            console.log('An error occurred', err);
        } else {
            console.log('Result saved for', name);
        }
    });
});
percentage.emit('calculate','Alice',75,80,78,88,92);
percentage.emit('calculate','Bob',69,69,69,69,69);
percentage.emit('calculate','Charlie',95,88,92,85,90);
