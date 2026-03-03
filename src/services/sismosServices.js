import axios from "axios";

const API_URL = "https://api.gael.cloud/general/public/sismos";

export async function fetchSismos() {
  try {
    const response = await axios.get(API_URL);
    return response.data; // arreglo de sismos
  } catch (error) {
    console.error("Error al obtener sismos:", error);
    return [];
  }
}