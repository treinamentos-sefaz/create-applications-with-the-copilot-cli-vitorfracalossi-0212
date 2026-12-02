#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - add | +  : adição (addition)
 *   - sub | -  : subtração (subtraction)
 *   - mul | x | * : multiplicação (multiplication; use '*' entre aspas no shell)
 *   - div | /  : divisão (division)
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *
 * Exemplos:
 *   node src/calculator.js add 2 3     # 5
 *   node src/calculator.js sub 10 4    # 6
 *   node src/calculator.js mul 6 7     # 42
 *   node src/calculator.js div 8 2     # 4
 */

// Adição
function add(a, b) {
  return a + b;
}

// Subtração
function subtract(a, b) {
  return a - b;
}

// Multiplicação
function multiply(a, b) {
  return a * b;
}

// Divisão (erro em caso de divisão por zero)
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Módulo (resto da divisão; erro em caso de divisor zero)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Potência
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Raiz quadrada (erro para números negativos)
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de número negativo.');
  }
  return Math.sqrt(n);
}

const operations = {
  add, '+': add,
  sub: subtract, '-': subtract,
  mul: multiply, x: multiply, '*': multiply,
  div: divide, '/': divide,
};

function calculate(op, a, b) {
  const fn = operations[op];
  if (!fn) {
    throw new Error(`Operação inválida: "${op}". Use add, sub, mul ou div.`);
  }
  const x = Number(a);
  const y = Number(b);
  if (a === undefined || b === undefined || a === '' || b === '' || Number.isNaN(x) || Number.isNaN(y)) {
    throw new Error('Operandos inválidos: informe dois números.');
  }
  return fn(x, y);
}

function main() {
  const [op, a, b] = process.argv.slice(2);
  if (!op) {
    console.error('Uso: node src/calculator.js <add|sub|mul|div> <a> <b>');
    process.exit(1);
  }
  try {
    console.log(calculate(op, a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot, calculate };
