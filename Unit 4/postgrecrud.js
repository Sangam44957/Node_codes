import pool from './db.js';

const createstudent = async(id,name, address, cgpa) => {
    const result = await pool.query("INSERT INTO student (id, name ,address,cgpa) VALUES ($1 ,$2 ,$3, $4 ) returning *",[id,name,address,cgpa]); 
    console.log(result.rows);
};

const getstudent = async()=>{
    const result = await pool.query("SELECT * FROM student");
    console.log(result.rows);
};

const updatestudent = async(id, cgpa) => {
    const result = await pool.query("UPDATE student SET cgpa = $1 WHERE id = $2 returning *",[cgpa, id]);
    console.log("data updated");
};

async function main() {
    await createstudent(5, 'Manoj', 'Delhi', 8.7);
    await pool.end();
}

main();