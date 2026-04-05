//  Entry point: Es el archivo principal que corre toda la aplicación. En este caso "index.js"

import express from "express"
import bodyParser from "body-parser";
import { connectDB } from "./db.js";
import { PORT, SECRET } from "./config.js";
import { userRoute } from "./src/routes/userRoute.js";
import session from "express-session";
import { categoryRoute } from "./src/routes/categoryRoute.js";
import { productRoute } from "./src/routes/productRoute.js";
import cors from "cors"
/* -------------------------------------------------------------------------------- */

//  Crea una instancia de servidor de express.
const app = express();

//  Configuramos la ruta estatica de imagenes

app.use(cors({
    //  Permitimos todas las conexiones desde cualquier puerto/id
    origin: "*",
    //  Decidimos cuales van a ser los metodos permitidos
    methods: ["GET","POST", "PUT", "PATCH", "DELETE"]
}))

//  El puerto "3000" es porque es lo que generalmente se usa y la idea es que se ponga un puerto donde no entre en conflicto con ningun otro. 

//  Conexion a la base de datos.
connectDB();

/* -------------------------------------------------------------------------------- */

//  Parsear a Json las solicitudes.
//  Middlewares.
app.use(bodyParser.json())

//  Parsear el cuerpo de la solcitud para que pueda ser leida.
app.use(bodyParser.urlencoded({ extended: true }))

/* -------------------------------------------------------------------------------- */

//  Generamos el uso de la sesión

app.use(
    session({
        secret: SECRET,             //  Dato unico de nuestro sistema.
        resave: false,              //  Evita que la sesión se vuelva a guardar.
        saveUninitialized: false    //  Evita que se guarde una sesión no inicializada.
    })
)

/* -------------------------------------------------------------------------------- */

//  Rutas:

//  Ruta para el usuario
app.use("/api/user", userRoute)

app.use("/api/category", categoryRoute)

app.use("/api/product", productRoute)


/* -------------------------------------------------------------------------------- */


//  Crear la escucha del servidor para hacerlo correr

app.listen(PORT, () => {
    console.log(`Server running at ${PORT}`)
})

/* -------------------------------------------------------------------------------- */
