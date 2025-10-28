import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../app.reducer';
import { toggleAll } from '../todo.action';

@Component({
  selector: 'app-todo-page',
  standalone: false,
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.css',
})
export class TodoPage {
  completados: boolean = false;

  constructor(private stroe: Store<AppState>) {}
  toggleAll() {
    this.completados = !this.completados;
    this.stroe.dispatch(toggleAll({ completado: this.completados }) );
  }
}
