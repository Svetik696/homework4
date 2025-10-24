//1/Сумма чисел от 1 до N
//Напиши функцию sumTo(n) , которая возвращает сумму всех чисел от 1 до n
//Решение с помощью цикла
function sumTo(n) {
    let sum=0;
    for(let i=1; i<=n; i++) {
        sum +=i;
    }
    return sum;
}
console.log(sumTo(5));

//Решение через рекурсию
function sumTo(n) {
  if (n == 1) return 1;
  return n + sumTo(n - 1);
}
console.log(sumTo(8));

//Решение по математической формуле
function sumTo(n) {
  return n * (n + 1) / 2;
}
console.log(sumTo(10));

//2.Степень числа
//Напиши функцию pow(base, exponent) , которая возводит base в степень exponent с помощью цикла.
function pow(base, exponent) {
    //проверяем, если степень 0, возвращаем 1
     if (exponent === 0) {  
        return 1;  
    } 
    // Определяем знак результата для отрицательных степеней  
    const isNegative = exponent < 0;  
    exponent = Math.abs(exponent);  
    let result = 1;   
    // Умножаем base на себя exponent раз  
    for (let i = 0; i < exponent; i++) {  
        result *= base;  
    }   
    // Если степень была отрицательной, возвращаем обратное значение  
    return isNegative ? 1 / result : result;  
}  
console.log(pow(2,3));

//3. Подсчёт чётный чисел
//Функция countEven(n) должна вернуть количество чётных чисел от 1 до n
function countEven(n) {  
    // Проверяем, является ли число положительным  
    if (n<1) {  
        return 0;  
    }    
    // Если n чётное, то количество чётных чисел равно n/2  
    // Если n нечётное, то количество чётных чисел равно (n-1)/2  
    return Math.floor(n/2);  
} 
console.log(countEven(10));

//4. Факториал числа
//Реализуй factorial(n) с помощью цикла
function factorial(n) {  
    // Проверяем, что число неотрицательное  
    if (n<0) {  
        return 'Ошибка: число должно быть неотрицательным';  
    }  
    // Факториал 0 равен 1  
    let result = 1;  
    // Вычисляем факториал через цикл  
    for (let i=1; i <= n; i++) {  
        result *=i;  
    }  
    return result;  
}  
console.log(factorial(6));

//5. Повтор строки
//Напиши функцию repeatText(text, count) , которая возвращает строку, повторённую count раз подряд (без String.repeat ).
function repeatText(text, count) {  
    // Проверяем, что count не отрицательное  
    if (count<0) {  
        throw new Error('Количество повторений должно быть положительным числом');  
    }   
    // Создаем пустую строку для результата  
    let result= '';    
    // Добавляем текст нужное количество раз  
    for (let i=0; i<count; i++) {  
        result +=text;  
    }  
    return result;  
}  
console.log(repeatText('abc',3));

//Средний уровень
//6. Числа в диапазоне
//Функция printRange(start, end) выводит все числа от start до end (включительно)
//С использованием for-цикла
function printRange(start, end) {
    let text="";
    for (let i=start; i<=end; i++) {
        text +=i+','; }
        return text.slice(0,-1);
    }
    console.log(printRange(2,8));

//7. Подсчёт цифр
//Функция countDigits(num) возвращает, сколько цифр в числе num
function countDigits(number) {  
    return number.toString().length;  
} 
console.log(countDigits(123456));

//8. Сумма цифр числа
//Функция sumDigits(num) находит сумму всех цифр числа (используя % и Math.floor)
function sumDigits(num) {
    //приводим число к положительному, чтобы избежать проблем с отрицательным знаком
    num=Math.abs(num);
    let sum=0;
    while(num>0) {
        //получаем последнюю цифру числа с помощью остатка от деления на 10
        sum +=num%10;
        //отбрасываем последнюю цифру, деля число на 10 и округляя вниз
        num=Math.floor(num/10);
        }
        return sum;
}
console.log(sumDigits(234));

//9. Таблица умножения
//Функция printTable(n) выводит таблицу умножения для числа n (от 1 до 10)
/*В JavaScript нет функции с названием printTable для создания таблицы умножения. 
Однако есть несколько подходов к этой задаче, которые не используют printTable.*/
for (let i = 1; i <= 9;  i += 1) {
  for (let j = 1; j <= 9; j += 1) {
    console.log(`${i} x ${j} = ${i * j}`);
  }
  console.log(); // добавляет пустую строку после каждого блока
}; 

//10. Обратный отсчёт
//Функция countdown(from) выводит все числа от from до 1
function countDown(from) {  
    for (let i = from; i>0; i--) {  
        console.log(i);  
    }  
    console.log('Финиш');  
} 
console.log(countDown(8));

//Сложный уровень
//11. Числа Фибоначчи
//Функция fibonacci(n) возвращает n -е число Фибоначчи
function fib(n) {
  return n<=1 ? n:fib(n-1)+fib(n-2);
}
console.log(fib(3));

//12. Реверс числа
//Функция reverseNumber(num) возвращает число в обратном порядке цифр
function reverseNumber(num) {
  return parseInt(num.toString().split('').reverse().join(''));
}
let num=768493;
let rev=reverseNumber(num);
console.log("Reverse number: "+rev);

//13. Проверка на палиндром (число)
//Функция isPalindrome(num) возвращает true , если число читается одинаково в обе стороны.
function isPalindrome(number) {  
    const str=number.toString();  
    const reversedStr=str.split('').reverse().join('');  
    return str===reversedStr;  
} 
console.log(isPalindrome(121));

//14.  Нахождение делителей
//Функция divisors(n) выводит все числа, на которые делится n без остатка
function getDivisorsCnt(n) {
    var divisors=0;
    mod=n;
    while(mod > 0) {
      if(n % mod===0) {
        divisors++;
      }
      mod--;
    }
    return divisors;
}
console.log(getDivisorsCnt(6));

//15. Простое число
//Функция isPrime(n) возвращает true , если число простое
function isPrime(num) {
  for (let i=2; i<num; i++) {
    if (num % i===0) return false;
  }
  return num !==1;
}
console.log(isPrime(2));