import { sum } from './sum';

describe('', () => {
  it('should sum two numbers', () => {
    const num1 = 10;
    const num2 = 10;
    const result = sum(num1, num2);
    expect(result).toBe(20);
  });
});
