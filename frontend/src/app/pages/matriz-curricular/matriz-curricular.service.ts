import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Semestre } from './types/types';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MatrizCurricularService {
  
  private http = inject(HttpClient);

  getMatrizCurricular(cdCurso: number) {
    return this.http.get(`${environment.apiUrl}/semestres?cdCurso=${cdCurso}`);
  }

  updateMatrizCurricular(list: Semestre[], cdCurso: number) {
    return this.http.put(`${environment.apiUrl}/semestres?cdCurso=${cdCurso}`, list);
  }

}
