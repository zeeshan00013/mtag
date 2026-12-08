import lahore from "./lahore";
import rawalpindi from "./rawalpindi";
import faisalabad from "./faisalabad";
import multan from "./multan";
import sialkot from "./sialkot";

export const CITIES = [lahore, rawalpindi, faisalabad, multan, sialkot];

export function getCity(slug) {
  return CITIES.find((c) => c.slug === slug);
}
