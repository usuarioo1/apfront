// Usar la API interna para no exponer variables de entorno
export async function getAnillos() {
    const res = await fetch('/api/anillos');
    const data = await res.json();
    if (!data.success && data.error) {
        throw new Error(data.error);
    }
    return data.info;
}

export const getAnilloById = async (id) => {
    try {
        const response = await fetch(`/api/anillos/${id}`);
        const data = await response.json();
        if (!data.success && data.error) {
            throw new Error(data.error);
        }
        if (data && data.success && data.info) {
            return data.info;
        } else {
            console.error('Anillo no encontrado en la respuesta');
            return null;
        }
    } catch (error) {
        console.error('Error fetching anillo by id:', error);
        return null;
    }
};
