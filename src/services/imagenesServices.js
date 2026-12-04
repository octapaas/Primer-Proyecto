const API_KEY = "0b55a3b0b848dfab0fea70291c38d8d7";

const convertirABase64 = (archivo) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(archivo);
        reader.onload = () => {
            const base64Puro = reader.result.split(",")[1];
            resolve(base64Puro);
        };
        reader.onerror = (error) => reject(error);
    });
};

export const subirImagen = async (archivo) => {
    const imagenBase64 = await convertirABase64(archivo);

    const formData = new FormData();
    formData.append("image", imagenBase64);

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

