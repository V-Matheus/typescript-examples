import {
  forSimples,
  forEachSimples,
  joinSimples,
  sortSimples,
  sliceSimples,
  filterSimples
} from '../src/arrays';

describe('forSimples', () => {
  it('deve retornar os quadrados dos números', () => {
    expect(forSimples([2, 3])).toEqual([4, 9]);
  });
});

describe('forEachSimples', () => {
  it('deve retornar os quadrados dos números usando forEach', () => {
    expect(forEachSimples([2, 3])).toEqual([4, 9]);
  });
});

describe('joinSimples', () => {
  it('deve retornar as strings concatenadas com espaço', () => {
    expect(joinSimples(['Arrays', 'com', 'TypeScript'])).toBe('Arrays com TypeScript');
  });
});

describe('sortSimples', () => {
  it('deve retornar o array ordenado', () => {
    expect(sortSimples(['Carro', 'Boneco', 'Ave', 'Lapis'])).toEqual(['Ave', 'Boneco', 'Carro', 'Lapis']);
  });
});

describe('sliceSimples', () => {
  it('deve retornar os dois primeiros elementos do array', () => {
    expect(sliceSimples([8, 3, 9, 5, 6, 12])).toEqual([8, 3]);
  });
});

describe('filterSimples', () => {
  it('deve retornar apenas os números pares', () => {
    expect(filterSimples([8, 3, 9, 5, 6, 12])).toEqual([8, 6, 12]);
  });
});