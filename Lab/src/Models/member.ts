export type MemberType = 'etudiant' | 'enseignant';

// Champs communs (classe abstraite Membre côté Spring)
export interface Member {
  id?: number;
  cin: string;
  nom: string;
  prenom: string;
  email: string;
  dateNaissance?: string | null;
  cv?: string | null;
  password?: string;            // envoyé seulement, jamais renvoyé par le backend

  // Calculé par le frontend : le JSON Spring n'indique pas le type
  type?: MemberType;

  // Enseignant
  grade?: string | null;
  etablissement?: string | null;

  // Étudiant
  diplome?: string | null;
  sujet?: string | null;
  dateInscription?: string | null;
  encadrant?: Member | null;

  // Rempli uniquement par /membres/fullmember/{id}
  pubs?: any[];
  outils?: any[];
  evenements?: any[];
}