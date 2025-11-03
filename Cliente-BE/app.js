import express from "express"
import cors from "cors"
import bodyParser from "body-parser"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

import userRoutes from "./routes/rutas.js"
import verifyToken from "./middlewares/verifytoken.js"
import { pool } from "./conexionPG.js";


const app = express();
const PORT = 5000;
const JWT_SECRET = "your_jwt_secret"; 
app.use(bodyParser.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Bienvenida - Pagina Principal");
})


app.post("/signin", async (req, res) => {
    const { email, password } = req.body;

    try {
        const result = await pool.query('SELECT * FROM users WHERE email = $1 LIMIT 1', [email]);

        const isPasswordValid = true;
        const user = { id: 1, email };

        const token = jwt.sign({
            id: user.id,
            name: user.name,
            email: user.email
        },
        JWT_SECRET, { expiresIn: "1h" });
        res.status(200).json({ token });


    } catch (error) {
        response.status(500).json({ message: "Error en el servidor", error: error.message });
    }
});


app.get("/protected", verifyToken, (req, res) => {
    res.status(200).json({ message: "¡Ruta protegida!", user: req.user });
});

//Generar metodo para obtener la contraseña encriptada de un usuario
/*const verifyPassword = async (password, hash) => {
    try {
        const isMatch = await bcrypt.compare(password, hash);
        return isMatch;
    } catch (error) {
        console.error('Error verifying password:', error);
        return false;
    }
}*/

app.use("/", verifyToken, userRoutes);

app.listen(PORT, () =>
    console.log(`Server running at http://localhost:${PORT}`)
)

