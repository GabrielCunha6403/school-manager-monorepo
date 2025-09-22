import { Curso } from "../../cursos/types/types";
import { Disciplina } from "../../disciplinas/types/types";

export class Semestre {
    semestre!: number;
    disciplinas: Disciplina[] = []; 
    constructor(entity: SemestreEntity) {
        this.semestre = entity.semestre;
        this.disciplinas = entity.disciplina ? [entity.disciplina] : [];
    }
}

export class SemestreEntity {
    semestre!: number;
    disciplina!: Disciplina | null; 
    curso!: Curso;
}