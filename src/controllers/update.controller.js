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

const uploader = multer({ storage: storage });

const updateGatewa = async (req, res, next) => {
  try {
    let url_imagen = null;

    // Verificamos si el tipo de envío no es texto y se ha cargado un archivo
    if (req.body.tipo_envio !== 'texto' && req.file) {
      url_imagen = `/uploads/${req.file.filename}`;
    }

    const gatewaData = {
      proyecto: req.body.proyecto,
      text: req.body.text,
      url_imagen,
      codigo: req.body.codigo,
      url_api: req.body.url_api,
      tipo_envio: req.body.tipo_envio,
      apikeys: req.body.apikeys,
    };

    // Buscamos el documento existente por su ID y lo actualizamos
    const updatedGatewa = await gatewa.findByIdAndUpdate(req.body._id, gatewaData, { new: true });

    if (!updatedGatewa) {
      return res.status(404).json({ error: "No se encontró el documento para actualizar" });
    }
    console.log(savedGatewa);

    // Puedes elegir entre enviar un mensaje o redirigir, pero no ambos.
    // res.send("Agregado correctamente");
    res.redirect("/");
    return;
  } catch (error) {
    console.log(error);
    return res.render("error", { errorMessage: error.message });
  }
};

module.exports = { uploader, updateGatewa };

