const gatewa = require("../models/gatway.js");
const fs = require("fs");
const path = require("path");

const renderGatewas = async (req, res) => {
  try {
    const Gatewa = await gatewa.find().lean();
    res.render("index", {
      Gatewa,
    });
  } catch (error) {
    console.log({ error });
    return res.render("error", { errorMessage: error.message });
  }
};

const GatewaToggleDone = async (req, res, next) => {
  let { id } = req.params;
  const Gatewa = await gatewa.findById(id);
  Gatewa.done = !Gatewa.done;
  await Gatewa.save();
  res.redirect("/");
};

const renderGatewaEdit = async (req, res, next) => {
  const Gatewa = await gatewa.findById(req.params.id).lean();
  res.render("edit", {
    Gatewa,
  });
};
const crear = async (req, res, next) => {
  const Gatewa = await gatewa.findById(req.params.id).lean();
  res.render("agregar", {
    Gatewa,
  });
};

const editGatewa = async (req, res, next) => {
  const { id } = req.params;
  await gatewa.updateOne({ _id: id }, req.body);
  res.redirect("/");
  next;
};

const deleteGatewa = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Obtén el registro antes de eliminarlo para obtener la ruta del archivo
    const gatewaData = await gatewa.findById(id);

    // Verifica si existe la ruta del archivo en el registro
    if (gatewaData && gatewaData.url_imagen) {
      const filePath = path.join(__dirname, "..", gatewaData.url_imagen);

      // Verifica si el archivo existe antes de intentar eliminarlo
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log(`Archivo eliminado: ${filePath}`);
      } else {
        console.log(`El archivo no existe: ${filePath}`);
      }
    }

    // Elimina el registro de la base de datos
    await gatewa.findByIdAndDelete(id);

    res.redirect("/");
  } catch (error) {
    console.error("Error al eliminar el registro:", error);
    res.render("error", { errorMessage: "Error al eliminar el registro" + error });
  }
};

module.exports = {
  renderGatewas,
  deleteGatewa,
  renderGatewaEdit,
  editGatewa,
  GatewaToggleDone,
  crear,
};
