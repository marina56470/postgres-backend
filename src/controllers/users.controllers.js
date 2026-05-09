import { pool } from "../db.js";

export const getUsers = async (req, res) => {

    const { rows } = await pool.query('select * from users')
    console.log(rows)
    res.json(rows);
}

 export const getUser = async (req, res) => {
    const { id } = req.params
    const { rows } = await pool.query('select * from users where id = $1', [id]);
    if (rows.length === 0) {
        return res.status(404).json({ message: "user not found" });
    }
    res.json(rows[0]);
}

export const createUser = async (req, res) => {
   try {
     const data = req.body
    const { rows } = await pool.query(
        "insert into users (name, email) values ($1, $2) returning *",
        [data.name, data.email])
    return res.json(rows[0]);
    
   } catch (error) {
    if (error?.code === "23505") {
        return res.status(409).json({mensaje: 'email already exists'})

    }
    return res.status(500).json({message: 'internal server error'});
    
   }
}

export const deleteUser = async (req, res) => {
    const { id } = req.params
    const { rowCount } = await pool.query('delete from users where id = $1 returning *', [id]);


    if (rowCount === 0) {
        return res.status(404).json({ message: "user not found" });
    }

    return res.sendStatus(204)
}

export const updateUser = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    const {rows} = await pool.query('Update users set name = $1, email = $2 where id = $3 returning *', [data.name,data.email,id])
    
    return res.json(rows[0]);
}