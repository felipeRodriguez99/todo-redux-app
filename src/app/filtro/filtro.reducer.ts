import { createReducer, on } from '@ngrx/store';
import { FiltroValidos, setFiltro } from './filtro.actions';


export const initialState: FiltroValidos = 'todos';

export const _filtroReducer = createReducer<FiltroValidos>(
  initialState,
  on(setFiltro, (state, {filtro}) => filtro as FiltroValidos)  
);

export function filtroReducer(state: any, action: any) {
  return _filtroReducer(state, action);
}
