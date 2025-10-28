import { Pipe, PipeTransform } from '@angular/core';
import { Todo } from './models/todo.model';
import { FiltroValidos } from '../filtro/filtro.actions';

@Pipe({
  name: 'filtroTodo',
  standalone: false
})
export class FiltroPipe implements PipeTransform {

  transform(todos: Todo[] , filtro?: FiltroValidos): Todo[] {    
    if (!Array.isArray(todos)) {
      return [];
    }

    if (!filtro) {
      return todos;
    }
    
    switch (filtro) {
      case 'completados':
        return todos.filter(todo => todo.completado);
      case 'pendientes':
        return todos.filter(todo => !todo.completado);
      default:
        return todos;
    }
  }

}
