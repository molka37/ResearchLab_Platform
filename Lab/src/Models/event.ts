// Correspond à l'entité Evenement de evenement-service
export interface EventModel {
  id?: number;
  titre: string;
  date: string | null;
  lieu: string;
}
