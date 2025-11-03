import pool from '../conexionPG.js';

export const displayHome = (req, res) => {
  res.send("Laboratorio 8 - Andrea Álvarez 👩‍💻🚀")
}

export const getUsers = (_request, response) => {
  pool.query('SELECT * FROM users ORDER BY id ASC', (error, results) => {
    if (error) {
      throw error
    }
    response.status(200).json(results.rows)
  })
}

export const getUserById = (request, response) => {
  const id = parseInt(request.params.id)

  pool.query('SELECT * FROM users WHERE id = $1', [id], (error, results) => {
    if (error) {
      throw error
    }
    response.status(200).json(results.rows[0])
  })
}

export const createUser = (request, response) => {
  const { name, email, password } = request.body

  pool.query('INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *', 
    [name, email, password], (error, results) => {
    if (error) {
      throw error
    }
    response.status(201).send(`Usuario añadido: ${results.rows[0].name}`)
  })
}

export const updateUser = async(request, response) => {
  const {id} = request.params;
  const {name, email} = request.body;
  const result = await pool.query('UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *', [name, email, id]);

  response.status(200).send(`Usuario modificado: ${result.rows[0].name}`);
}

export const deleteUser = async(request, response) => {
  const {id} = request.params;
  await pool.query('DELETE FROM users WHERE id = $1', [id]);
  response.status(200).send(`Usuario eliminado`);
}
