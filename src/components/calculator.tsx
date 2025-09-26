"use client";

import { useState } from 'react';
import type { FC } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Operator = '+' | '-' | '×' | '÷';

export const Calculator: FC = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [operator, setOperator] = useState<Operator | null>(null);
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);
  const [memory, setMemory] = useState(0);

  const inputDigit = (digit: string) => {
    if (displayValue.length >= 15) return;
    if (waitingForSecondOperand) {
      setDisplayValue(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? digit : displayValue + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
        setDisplayValue('0.');
        setWaitingForSecondOperand(false);
        return;
    }
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  };

  const clearDisplay = () => {
    setDisplayValue('0');
    setOperator(null);
    setFirstOperand(null);
    setWaitingForSecondOperand(false);
  };
  
  const performOperation = (nextOperator: Operator) => {
    const inputValue = parseFloat(displayValue);

    if (operator && waitingForSecondOperand) {
      setOperator(nextOperator);
      return;
    }

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplayValue(String(result));
      setFirstOperand(result);
    }
    
    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const handleEquals = () => {
    const inputValue = parseFloat(displayValue);
    if (operator && firstOperand !== null) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplayValue(String(result));
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(true);
    }
  }

  const calculate = (first: number, second: number, op: Operator): number => {
    let result: number;
    switch (op) {
      case '+': result = first + second; break;
      case '-': result = first - second; break;
      case '×': result = first * second; break;
      case '÷': result = first / second; break;
      default: return second;
    }
    return parseFloat(result.toPrecision(15));
  };
  
  const handleMemory = (memOp: 'MC' | 'MR' | 'M+' | 'M-') => {
      const currentValue = parseFloat(displayValue);
      switch(memOp) {
          case 'MC':
              setMemory(0);
              break;
          case 'MR':
              setDisplayValue(String(memory));
              break;
          case 'M+':
              setMemory(memory + currentValue);
              break;
          case 'M-':
              setMemory(memory - currentValue);
              break;
      }
       if (memOp !== 'MR') {
        setWaitingForSecondOperand(true);
      }
  }

  const buttons = [
    { label: 'MC', handler: () => handleMemory('MC'), className: 'bg-secondary text-secondary-foreground hover:bg-secondary/80' },
    { label: 'MR', handler: () => handleMemory('MR'), className: 'bg-secondary text-secondary-foreground hover:bg-secondary/80' },
    { label: 'M-', handler: () => handleMemory('M-'), className: 'bg-secondary text-secondary-foreground hover:bg-secondary/80' },
    { label: 'M+', handler: () => handleMemory('M+'), className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
    
    { label: 'C', handler: clearDisplay, className: 'bg-destructive text-destructive-foreground hover:bg-destructive/90' },
    { label: '±', handler: () => setDisplayValue(String(parseFloat(displayValue) * -1)), className: 'bg-secondary text-secondary-foreground hover:bg-secondary/80' },
    { label: '%', handler: () => setDisplayValue(String(parseFloat(displayValue) / 100)), className: 'bg-secondary text-secondary-foreground hover:bg-secondary/80' },
    { label: '÷', handler: () => performOperation('÷'), className: 'bg-accent text-accent-foreground hover:bg-accent/90' },

    { label: '7', handler: () => inputDigit('7') },
    { label: '8', handler: () => inputDigit('8') },
    { label: '9', handler: () => inputDigit('9') },
    { label: '×', handler: () => performOperation('×'), className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
    
    { label: '4', handler: () => inputDigit('4') },
    { label: '5', handler: () => inputDigit('5') },
    { label: '6', handler: () => inputDigit('6') },
    { label: '-', handler: () => performOperation('-'), className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
    
    { label: '1', handler: () => inputDigit('1') },
    { label: '2', handler: () => inputDigit('2') },
    { label: '3', handler: () => inputDigit('3') },
    { label: '+', handler: () => performOperation('+'), className: 'bg-accent text-accent-foreground hover:bg-accent/90' },

    { label: '0', handler: () => inputDigit('0'), className: 'col-span-2' },
    { label: '.', handler: inputDecimal },
    { label: '=', handler: handleEquals, className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
  ];
  
  const getDisplayFontSize = () => {
      if (displayValue.length > 12) return 'text-3xl';
      if (displayValue.length > 9) return 'text-4xl';
      return 'text-5xl';
  }

  return (
    <div className="w-full max-w-xs mx-auto text-foreground font-code">
        <div className="text-center mb-2">
            <h1 className="text-4xl font-bold text-primary inline-block mr-2">CASIO</h1>
            <p className="text-xs text-muted-foreground">ELECTRONIC CALCULATOR</p>
        </div>
        <Card className="shadow-2xl rounded-lg overflow-hidden bg-card border-2 border-primary/20">
            <CardContent className="p-2 space-y-2">
                <div className="bg-green-900/50 rounded-md text-right p-4 font-mono h-24 flex items-end justify-end break-all overflow-hidden border-2 border-black/20">
                    <span className={cn("transition-all text-lime-300", getDisplayFontSize())}>{displayValue}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                    {buttons.map(({ label, handler, className }) => (
                        <Button
                            key={label}
                            onClick={handler}
                            className={cn(
                                "h-14 text-xl rounded-md shadow-inner transition-transform transform active:scale-95 focus:ring-1 focus:ring-ring focus:ring-offset-1 focus:ring-offset-background",
                                className,
                                !className && 'bg-primary text-primary-foreground hover:bg-primary/90'
                            )}
                        >
                            {label}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
