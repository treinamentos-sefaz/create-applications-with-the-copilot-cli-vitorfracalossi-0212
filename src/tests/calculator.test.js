const { add, subtract, multiply, divide, modulo, power, squareRoot, calculate } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('com zero', () => expect(add(0, 7)).toBe(7));
  test('decimais', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(4, 10)).toBe(-6));
  test('com zero', () => expect(subtract(5, 0)).toBe(5));
  test('decimais', () => expect(subtract(0.5, 0.25)).toBeCloseTo(0.25));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('por zero', () => expect(multiply(9, 0)).toBe(0));
  test('sinais diferentes', () => expect(multiply(-3, 4)).toBe(-12));
  test('dois negativos', () => expect(multiply(-3, -4)).toBe(12));
  test('decimais', () => expect(multiply(1.5, 2)).toBeCloseTo(3));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(1, 4)).toBe(0.25));
  test('sinais diferentes', () => expect(divide(-10, 2)).toBe(-5));
  test('zero dividido por número', () => expect(divide(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => divide(5, 0)).toThrow('Divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => divide(0, 0)).toThrow('Divisão por zero');
  });
});

describe('calculate', () => {
  test.each([
    ['add', '2', '3', 5],
    ['+', '2', '3', 5],
    ['sub', '10', '4', 6],
    ['-', '10', '4', 6],
    ['mul', '45', '2', 90],
    ['x', '45', '2', 90],
    ['*', '45', '2', 90],
    ['div', '20', '5', 4],
    ['/', '20', '5', 4],
  ])('%s %s %s = %d', (op, a, b, expected) => {
    expect(calculate(op, a, b)).toBe(expected);
  });

  test('operação inválida', () => {
    expect(() => calculate('pow', '2', '3')).toThrow('Operação inválida');
  });
  test('operando não numérico', () => {
    expect(() => calculate('add', 'abc', '3')).toThrow('Operandos inválidos');
  });
  test('operando ausente', () => {
    expect(() => calculate('add', '2')).toThrow('Operandos inválidos');
  });
  test('operando vazio', () => {
    expect(() => calculate('add', '', '3')).toThrow('Operandos inválidos');
  });
  test('divisão por zero', () => {
    expect(() => calculate('div', '8', '0')).toThrow('Divisão por zero');
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('divisível', () => expect(modulo(10, 5)).toBe(0));
  test('dividendo menor que divisor', () => expect(modulo(2, 5)).toBe(2));
  test('dividendo negativo', () => expect(modulo(-5, 3)).toBe(-2));
  test('decimais', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('módulo por zero', () => {
    expect(() => modulo(5, 0)).toThrow('Módulo por zero');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('expoente zero', () => expect(power(5, 0)).toBe(1));
  test('expoente negativo', () => expect(power(2, -2)).toBe(0.25));
  test('base negativa', () => expect(power(-2, 3)).toBe(-8));
  test('zero elevado a zero', () => expect(power(0, 0)).toBe(1));
  test('expoente fracionário', () => expect(power(9, 0.5)).toBe(3));
});

describe('squareRoot', () => {
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('zero', () => expect(squareRoot(0)).toBe(0));
  test('não quadrado perfeito', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('decimal', () => expect(squareRoot(0.25)).toBe(0.5));
  test('número negativo', () => {
    expect(() => squareRoot(-4)).toThrow('raiz quadrada de número negativo');
  });
});
