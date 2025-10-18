import express from 'express';
import router from './routes/index.js';
import db from './config/db.js';

const app = express();
//conectar base datos
db.authenticate()
    .then( () => console.log('Base de datos conectada'))
    .catch( error => console.log(error))

// definiendo el puerto
const port = process.env.PORT || 4000;
//habilitar Pug
app.set('view engine', 'pug');

//obtener el aña actual
app.use( (req, res, next) => {
    const year = new Date();
    
    res.locals.ActualYear = year.getFullYear();
    res.locals.nombreSitio = "Agencia de Viajes";
    next();
});
//agregar body parser para leer los datos del formulario
app.use(express.urlencoded({extended: true}))

//definir la carpeta publica
app.use(express.static('public'));



//agregar router
app.use('/', router);

app.listen(port, ()=> {
    console.log(`el servidor esta funcionando en el puerto ${port}`);
});