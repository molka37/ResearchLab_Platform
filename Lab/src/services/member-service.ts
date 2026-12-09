import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { Member, MemberType } from '../Models/member';
import { apiUrl } from '../app/environment';

@Injectable({
  providedIn: 'root'
})
export class MemberService {

  private url = `${apiUrl}/membres`;

  constructor(private http: HttpClient) {}

  /** Le JSON Spring ne contient pas le type : un étudiant a le champ "diplome", un enseignant non. */
  private withType(m: Member): Member {
    return { ...m, type: 'diplome' in m ? 'etudiant' : 'enseignant' };
  }

  getAllMembers() {
    return this.http.get<Member[]>(this.url)
      .pipe(map(list => list.map(m => this.withType(m))));
  }

  getMemberById(id: number | string) {
    return this.http.get<Member>(`${this.url}/${id}`)
      .pipe(map(m => this.withType(m)));
  }

  /** Membre + ses publications, outils et événements (Feign côté backend). */
  getFullMember(id: number | string) {
    return this.http.get<Member>(`${this.url}/fullmember/${id}`)
      .pipe(map(m => this.withType(m)));
  }

  getEnseignants() {
    return this.http.get<Member[]>(`${this.url}/enseignant`)
      .pipe(map(list => list.map(m => this.withType(m))));
  }

  createMember(type: MemberType, member: Member) {
    return this.http.post<Member>(`${this.url}/${type}`, this.clean(member));
  }

  updateMember(type: MemberType, id: number | string, member: Member) {
    return this.http.put<Member>(`${this.url}/${type}/${id}`, this.clean(member));
  }

  affecterEncadrant(idEtudiant: number, idEnseignant: number) {
    return this.http.put<Member>(`${this.url}/etudiant/${idEtudiant}/encadrant/${idEnseignant}`, {});
  }

  // ===== Liaisons (tables d'association du service membre, chapitre 4) =====

  affecterPublication(idMembre: number, idPub: number) {
    return this.http.put<void>(`${this.url}/${idMembre}/publications/${idPub}`, {});
  }

  affecterOutil(idMembre: number, idOutil: number) {
    return this.http.put<void>(`${this.url}/${idMembre}/outils/${idOutil}`, {});
  }

  affecterEvenement(idMembre: number, idEvt: number) {
    return this.http.put<void>(`${this.url}/${idMembre}/evenements/${idEvt}`, {});
  }

  deleteMember(id: number | string) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  /** Retire les champs que Spring ne doit pas recevoir. */
  private clean(m: Member): Member {
    const { type, pubs, outils, evenements, encadrant, ...rest } = m;
    if (!rest.password) delete rest.password;   // vide = garder l'ancien mot de passe
    return rest;
  }
}
