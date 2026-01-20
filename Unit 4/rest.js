import pool from './db.js'
import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json())

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'students.html'));
});
app.post('/students',async(req,res)=>{
    const{id,name,address,cgpa} = req.body
    await pool.query('insert into student(id,name,address,cgpa) values($1,$2,$3,$4)',[id,name,address,cgpa])
    res.send("Done successfully")
})
app.get('/students',async(req,res)=>{
    const students = await pool.query('select * from student') 
    res.send(students.rows)
})
app.put('/students/:id',async(req,res)=>{
    const {id} = req.params
    const {name,address,cgpa} = req.body
    await pool.query('update student set name=$1,address=$2,cgpa=$3 where id=$4',[name,address,cgpa,id])
    res.send("Done successfully")
})
app.delete('/students/:id',async(req,res)=>{
    const {id} = req.params
    const result = await pool.query('delete from student where id=$1',[id])
    res.send("Deleted successfully")
})

app.listen(3000);