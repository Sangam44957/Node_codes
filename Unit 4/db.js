import pg from 'pg'
const {Pool} = pg
const pool = new Pool({
    user:'postgres',
    database:'lpu',
    host:'localhost',
    password:'Sm@70150',
    port:5432
})
export default pool;