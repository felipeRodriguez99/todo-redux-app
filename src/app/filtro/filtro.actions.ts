import { createAction, props} from '@ngrx/store';

export type FiltroValidos = 'todos' | 'completados' | 'pendientes';

export const setFiltro = createAction(
    '[Filtro] Set Filtro',
    props<{ filtro: FiltroValidos }>()
);