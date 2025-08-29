const API_URL = "https://playground.4geeks.com/contact";

export const obtenerAgendas = async() =>{
  try {
    const response = await fetch(`${API_URL}/agendas`);
    if (!response.ok) {
      throw new Error("Error al obtener las agendas");
    }
    const data = await response.json();
    console.log(data)
    return data.agendas
    
  } catch (error) {
    console.error("Error al cargar las agendas:", error);
  }
}