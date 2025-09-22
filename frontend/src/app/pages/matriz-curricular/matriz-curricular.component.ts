import { Component, inject, OnInit } from '@angular/core';
import { PageHeaderComponent } from "../../util/page-header/page-header.component";
import { Button } from "primeng/button";
import { TableModule } from 'primeng/table';
import { PanelModule } from 'primeng/panel';
import { TooltipModule } from 'primeng/tooltip';
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { MatrizCurricularService } from './matriz-curricular.service';
import { Semestre, SemestreEntity } from './types/types';
import { MessageService } from 'primeng/api';
import { DialogModule } from 'primeng/dialog';
import { Disciplina } from '../disciplinas/types/types';
import { DisciplinasService } from '../disciplinas/disciplinas.service';
import { KeycloakService } from '../../auth/keycloak.service';

@Component({
  selector: 'app-matriz-curricular',
  standalone: true,
  imports: [
    PageHeaderComponent,
    Button,
    RouterLink,
    TableModule,
    PanelModule,
    TooltipModule,
    DialogModule,
    TableModule
],
  templateUrl: './matriz-curricular.component.html',
  styleUrl: './matriz-curricular.component.scss'
})
export class MatrizCurricularComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private service = inject(MatrizCurricularService);
  private disciplinaService = inject(DisciplinasService);
  private message = inject(MessageService);
  private keycloakService = inject(KeycloakService);

  public isEditEnabled = false;
  public viewModalAddDisciplina = false;
  public cdCurso = this.route.snapshot.paramMap.get("cdCurso");
  public listSemestres: Semestre[] = [];
  public listDisciplinas: Disciplina[] = [];
  public semestreIndexToBeAdded: number | null = null; 
  
  ngOnInit(): void {
    this.getMatrizCurricular();
  }

  getMatrizCurricular() {
    this.service.getMatrizCurricular(parseInt(this.cdCurso!)).subscribe((res: any) => {
      this.listSemestres = [];
      this.castMatrizCurricularSemestre(res);
    });
  }

  listarDisciplinasBySemestre(semestre: number) {
    this.disciplinaService.listarDisciplinasBySemestre(parseInt(this.cdCurso!), semestre).subscribe((res: any) => {
      this.listDisciplinas = res;
    })
  }

  castMatrizCurricularSemestre(res: any) {
    res.forEach((el: SemestreEntity) => {
      const index = this.listSemestres.findIndex(s => s.semestre == el.semestre);
      if(index >= 0) {
        this.listSemestres[index].disciplinas.push(el.disciplina!);
      } else {
        this.listSemestres.push(new Semestre(el));
      }
    });
  }

  updateMatrizCurricular() {
    this.service.updateMatrizCurricular(this.listSemestres, parseInt(this.cdCurso!)).subscribe(res => {
      this.message.add({ severity: 'success', summary: `Matriz curricular atualizada com sucesso!` });
      this.router.navigate(['/cursos']);
    });
  }

  cancelEdit() {
    this.changeEditState();
    this.getMatrizCurricular();
  }

  changeEditState() {
    this.isEditEnabled = !this.isEditEnabled;
  }

  deleteDisciplina(semestreIndex: number, cdDisciplina: number) {
    if(this.listSemestres[semestreIndex].disciplinas.length == 1) this.deleteSemestre(semestreIndex);
    else this.listSemestres[semestreIndex].disciplinas = this.listSemestres[semestreIndex].disciplinas.filter((d: any) => d.cdDisciplina !== cdDisciplina);
  }

  deleteSemestre(semestreIndex: number) {
    this.listSemestres = this.listSemestres.filter((_: any, index: number) => index !== semestreIndex);
  }

  openModalAddDisciplina(semestreIndex: number) {
    this.listarDisciplinasBySemestre(semestreIndex + 1);
    this.semestreIndexToBeAdded = semestreIndex;
    this.viewModalAddDisciplina = true;
  }

  verifyDisciplina(cdDisciplina: number) {
    return this.semestreIndexToBeAdded != null ? this.listSemestres[this.semestreIndexToBeAdded!].disciplinas.some(d => d.cdDisciplina == cdDisciplina) : true;
  }

  addDisciplina(disciplina: any) {
    this.listSemestres[this.semestreIndexToBeAdded!].disciplinas.push(disciplina);
    this.viewModalAddDisciplina = false;
    this.semestreIndexToBeAdded = null;
  }

  addSemestre() {
    let semestreEntity = new SemestreEntity();
    semestreEntity.disciplina = null;
    this.listSemestres.push(new Semestre(semestreEntity));
  }

  canAccess(roles: string[]): boolean {
    return this.keycloakService.hasRole(roles);
  }

}
