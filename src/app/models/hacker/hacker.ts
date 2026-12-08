// (1) Modèle persistant
export type Hacker = {
  id: string;
  ip: string;
  countryName: string;
  regionName: string;
  city: string;
};
// (2) Modèle avant enregistrement
export type NewHacker = Omit<Hacker, 'id'>;