const API_KEY = "0b55a3b0b848dfab0fea70291c38d8d7"; 

export const subirImagen = async (archivo) => {
    const formData = new FormData();
    formData.append("image", archivo);

    const respuesta = await fetch(`https://api.imgbb.com/1/upload?key=${API_KEY}`, {
        method: "POST",
        body: formData
    });

    if (!respuesta.ok) {
        throw new Error("No se pudo subir la imagen a ImgBB.");
    }

    const datos = await respuesta.json();
    return datos.data.url;
};
