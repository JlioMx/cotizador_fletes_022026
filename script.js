// ==========================================
// SECCIÓN DE CONFIGURACIÓN (AJUSTA AQUÍ)
// ==========================================
const TARIFA_BASE_KM = 10; // El costo por kilómetro que mencionaste

const MULTIPLICADORES = {
    "moto": 1.0,      // Sin costo extra
    "auto": 2.0,     // 25% extra por ser vehículo
    "camioneta": 3.0  // 60% extra por carga pesada
};
// ==========================================

document.getElementById('btnCalcular').addEventListener('click', function() {
    const distancia = parseFloat(document.getElementById('distancia').value);
    const tipoVehiculo = document.getElementById('vehiculo').value;
    const resultDiv = document.getElementById('result');

    if (isNaN(distancia) || distancia <= 0) {
        alert("Por favor, ingresa una distancia válida.");
        return;
    }

    // Lógica del cálculo
    const factorExtra = MULTIPLICADORES[tipoVehiculo];
    const precioPorKmEfectivo = TARIFA_BASE_KM * factorExtra;
    const total = distancia * precioPorKmEfectivo;

    // Mostrar resultados
    document.getElementById('precioFinal').innerText = `$${total.toLocaleString('es-MX', {minimumFractionDigits: 2})} MXN`;
    document.getElementById('detalleCosto').innerText = `Tarifa aplicada: $${precioPorKmEfectivo.toFixed(2)} por km`;
    
    resultDiv.style.display = 'block';
});