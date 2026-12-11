const multer = require("multer");
const path = require("path");
const fs = require("fs");
const gatewa = require("../models/gatway");

const uploadFolder = "src/uploads/";

if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder);
  },
  filename: (req, file, cb) => {
    const uniqueIdentifier = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const extension = path.extname(file.originalname);
    const fileName = uniqueIdentifier + extension;
    cb(null, fileName);
  },
});

const upload = multer({ storage: storage });

const createGatewa = async (req, res, next) => {
  try {
    let url_imagen = null; // Inicializamos url_imagen como null

    // Verificamos si el tipo de envío no es texto y se ha cargado un archivo
    if (req.body.tipo_envio !== 'texto' && req.file) {
      url_imagen = `/uploads/${req.file.filename}`;
    }

    // Crea un objeto Gatewa con los datos del formulario
    const gatewaData = {
      proyecto: req.body.proyecto,
      text: req.body.text,
      url_imagen, // Utilizamos la variable url_imagen
      codigo: req.body.codigo,
      url_api: req.body.url_api,
      tipo_envio: req.body.tipo_envio,
      apikeys: req.body.apikeys,
    };

    // Crea una instancia del modelo Gatewa
    const newGatewa = new gatewa(gatewaData);

    // Guarda la instancia en la base de datos usando newGatewa.save()
    const savedGatewa = await newGatewa.save();
    console.log(savedGatewa);

    res.send("Agregado correctamente");
    res.redirect("/");
    return;
  } catch (error) {
    console.log(error);
    return res.render("error", { errorMessage: error.message });
  }
};

module.exports = { upload, createGatewa };
