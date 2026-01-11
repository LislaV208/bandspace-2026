export interface BaseState<T> {
  // Stan
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

export const initialBaseState = <T>(): BaseState<T> => ({
  data: null,
  isLoading: false,
  error: null,
});
