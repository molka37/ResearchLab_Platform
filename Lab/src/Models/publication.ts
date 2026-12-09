// Correspond à l'entité Publication de publication-service
export interface Publication {
  id?: number;
  type: string;
  titre: string;
  lien: string | null;
  date: string | null;
  sourcepdf: string | null;
}
