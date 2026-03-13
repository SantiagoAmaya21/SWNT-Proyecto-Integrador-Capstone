/**
 * Cálculo de huella de carbono (CO2e) con factores de emisión simplificados.
 * Fuentes aproximadas: EPA, DEFRA, factores típicos por país.
 */

// kg CO2e por kWh (mix eléctrico promedio Latinoamérica ~0.3-0.4)
const KG_CO2_PER_KWH = 0.35;

// kg CO2e por litro de gasolina/diesel (aproximado)
const KG_CO2_PER_LITER_FUEL = 2.31;

// kg CO2e por km por vehículo (promedio camioneta/furgoneta, ~0.2 kg/km). Asumimos 50 km/día por vehículo si no se especifica.
const KM_PER_VEHICLE_PER_DAY = 50;
const KG_CO2_PER_KM_VEHICLE = 0.2;

// kg CO2e por resma de papel (500 hojas A4, ~2.5 kg CO2e por resma)
const KG_CO2_PER_PAPER_RESMA = 2.5;

/**
 * Calcula las emisiones en kg CO2e a partir de los datos extraídos.
 * @param {{ electricity: number, vehicles: number, fuelLiters: number, paperResmas: number }} data
 * @returns {{ total: number, breakdown: Array<{ label: string, value: number, kg: number }> }}
 */
export function calculateCarbonFootprint(data) {
  const breakdown = [];

  const electricityKg = (data.electricity || 0) * KG_CO2_PER_KWH;
  if (data.electricity > 0) {
    breakdown.push({
      label: 'Electricidad',
      value: data.electricity,
      unit: 'kWh',
      kg: Math.round(electricityKg * 10) / 10,
    });
  }

  const vehicleKm = (data.vehicles || 0) * KM_PER_VEHICLE_PER_DAY;
  const vehiclesKg = vehicleKm * KG_CO2_PER_KM_VEHICLE;
  if (data.vehicles > 0) {
    breakdown.push({
      label: 'Vehículos (estimado por día)',
      value: data.vehicles,
      unit: `vehículos × ~${KM_PER_VEHICLE_PER_DAY} km`,
      kg: Math.round(vehiclesKg * 10) / 10,
    });
  }

  const fuelKg = (data.fuelLiters || 0) * KG_CO2_PER_LITER_FUEL;
  if (data.fuelLiters > 0) {
    breakdown.push({
      label: 'Combustible',
      value: data.fuelLiters,
      unit: 'L',
      kg: Math.round(fuelKg * 10) / 10,
    });
  }

  const paperKg = (data.paperResmas || 0) * KG_CO2_PER_PAPER_RESMA;
  if (data.paperResmas > 0) {
    breakdown.push({
      label: 'Papel',
      value: data.paperResmas,
      unit: 'resmas',
      kg: Math.round(paperKg * 10) / 10,
    });
  }

  const total = electricityKg + vehiclesKg + fuelKg + paperKg;

  return {
    total: Math.round(total * 10) / 10,
    totalKg: Math.round(total * 10) / 10,
    breakdown,
  };
}
