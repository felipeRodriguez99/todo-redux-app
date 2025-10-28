import { Store } from '@ngrx/store';
import { FormControl, Validators } from '@angular/forms';
import { Todo } from './../models/todo.model';
import {
  Component,
  ElementRef,
  Input,
  input,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { AppState } from '../../app.reducer';
import { toggle, editar, borrar } from '../todo.action';

@Component({
  selector: 'app-todo-item',
  standalone: false,
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem implements OnInit {
  @Input() todo: Todo = new Todo('');
  @ViewChild('inputFisico') txtInputFisico?: ElementRef;

  chkCompletado: FormControl = new FormControl(false);
  txtInput: FormControl = new FormControl('');

  editanto: boolean = false;

  constructor(private stroe: Store<AppState>) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['todo'] && changes['todo'].currentValue) {
      this.chkCompletado.setValue(this.todo.completado, { emitEvent: false });
      this.txtInput.setValue(this.todo.texto);
    }
  }

  ngOnInit(): void {
    this.chkCompletado = new FormControl(this.todo.completado);
    this.txtInput = new FormControl(this.todo.texto, Validators.required);
    this.chkCompletado.valueChanges.subscribe(() => {
      this.stroe.dispatch(toggle({ id: this.todo.id }));
    });
  }

  editar() {
    this.editanto = true;
    this.txtInput.setValue(this.todo.texto);
    setTimeout(() => {
      this.txtInputFisico?.nativeElement.select();
    }, 1);
  }

  terminarEdicion() {
    this.editanto = false;

    if (this.txtInput.invalid) return;
    if (this.txtInput.value == this.todo.texto) return;

    this.stroe.dispatch(editar({ id: this.todo.id, texto: this.txtInput.value }));
  }
  borrar() {
    this.stroe.dispatch(borrar({ id: this.todo.id }));
  }
}
