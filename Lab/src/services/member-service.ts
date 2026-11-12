import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Member } from '../Models/member';


@Injectable({
  providedIn: 'root'
})
export class MemberService {

  constructor(private http: HttpClient) {}

  getAllMembers() {
    return this.http.get<Member[]>('http://localhost:3000/member');
  }

  getMemberById(id: string) {
    return this.http.get<Member>(`http://localhost:3000/member/${id}`);
  }

  createMember(member: Omit<Member, 'id'>) {
    return this.http.post<Member>('http://localhost:3000/member', member);
  }

  updateMember(id: string, member: Omit<Member, 'id'>) {
    return this.http.put<Member>(`http://localhost:3000/member/${id}`, member);
  }

  deleteMember(id: string) {
    return this.http.delete<void>(`http://localhost:3000/member/${id}`);
  }
}