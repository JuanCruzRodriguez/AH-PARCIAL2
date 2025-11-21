import Pelicula from "../models/peliculasModel.js";

const getPeliculas = async (req, res) => {
  try {
    const peliculas = await Pelicula.find({ user: req.user.id });
    res.status(200).json({ msg: "ok", data: peliculas });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "No se pudieron obtener las películas" });
  }
};

const getPeliculaById = async (req, res) => {
  try {
    const pelicula = await Pelicula.findById(req.params.id);
    if (!pelicula) return res.status(404).json({ msg: "Película no encontrada" });
    if (pelicula.user.toString() !== req.user.id)
      return res.status(403).json({ msg: "No tienes permiso para ver esta película" });

    res.status(200).json({ msg: "ok", data: pelicula });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al buscar la película" });
  }
};

const createPelicula = async (req, res) => {
  try {
    const { titulo, genero, anio, descripcion, director } = req.body;

    if (!titulo || !genero || !anio || !descripcion || !director) {
      return res.status(400).json({ msg: "Todos los campos son obligatorios" });
    }

    const pelicula = new Pelicula({
      titulo,
      genero,
      anio,
      descripcion,
      director,
      favorita: false,
      user: req.user.id,
    });

    const data = await pelicula.save();
    res.status(201).json({ msg: "Película creada correctamente", data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "No se pudo crear la película" });
  }
};

const updatePelicula = async (req, res) => {
  try {
    const pelicula = await Pelicula.findById(req.params.id);
    if (!pelicula) return res.status(404).json({ msg: "Película no encontrada" });

    if (pelicula.user.toString() !== req.user.id) {
      return res.status(403).json({ msg: "No tienes permiso para editar esta película" });
    }

    const data = await Pelicula.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ msg: "Película actualizada", data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al actualizar la película" });
  }
};

const deletePelicula = async (req, res) => {
  try {
    const pelicula = await Pelicula.findById(req.params.id);
    if (!pelicula) return res.status(404).json({ msg: "Película no encontrada" });

    if (pelicula.user.toString() !== req.user.id) {
      return res.status(403).json({ msg: "No tienes permiso para eliminar esta película" });
    }

    await pelicula.deleteOne();
    res.status(200).json({ msg: "Película eliminada correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al eliminar la película" });
  }
};

const toggleFavorito = async (req, res) => {
  try {
    const pelicula = await Pelicula.findById(req.params.id);
    if (!pelicula) return res.status(404).json({ msg: "Película no encontrada" });

    if (pelicula.user.toString() !== req.user.id) {
      return res.status(403).json({ msg: "No tienes permiso para editar esta película" });
    }

    pelicula.favorita = !pelicula.favorita;
    await pelicula.save();

    res.status(200).json({ msg: "Favorito actualizado", data: pelicula });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al actualizar favorito" });
  }
};

export {
  getPeliculas,
  getPeliculaById,
  createPelicula,
  updatePelicula,
  deletePelicula,
  toggleFavorito,
};
