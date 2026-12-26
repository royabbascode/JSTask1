// 1. Ad, soyad və yaşı dəyişənlərdə saxlayıb konsola çıxarmaq
console.log("--- Tapşırıq 1 ---");

const firstName = "Aysel";
const lastName = "Məmmədova";
const age = 22;

console.log(`Ad: ${firstName}, Soyad: ${lastName}, Yaş: ${age}`);


// 2. İki ədədin cəmi, fərqi, hasili və nisbəti
console.log("--- Tapşırıq 2 ---");

const a = 20;
const b = 5;

console.log("Cəm:", a + b);
console.log("Fərq:", a - b);
console.log("Hasil:", a * b);

if (b === 0) {
  console.log("Nisbət: 0-a bölmək olmaz");
} else {
  console.log("Nisbət:", a / b);
}


// 3. Endirimdən sonra yekun qiymət
console.log("--- Tapşırıq 3 ---");

const price = 80;
const discountPercent = 15;

const discountAmount = (price * discountPercent) / 100;
const finalPrice = price - discountAmount;

console.log(`Yekun qiymət: ${finalPrice} AZN`);


// 4. Ədəd müsbət, mənfi, yoxsa sıfırdır
console.log("--- Tapşırıq 4 ---");

const number4 = -7;

if (number4 > 0) {
  console.log(`${number4} müsbətdir`);
} else if (number4 < 0) {
  console.log(`${number4} mənfidir`);
} else {
  console.log("Ədəd sıfırdır");
}


// 5. Ədəd tək, yoxsa cütdür
console.log("--- Tapşırıq 5 ---");

const number5 = 13;

// % qalığı verir: 2-yə böləndə qalıq 0-dırsa, ədəd cütdür
if (number5 % 2 === 0) {
  console.log(`${number5} cütdür`);
} else {
  console.log(`${number5} təkdir`);
}


// 6. Üç ədəddən ən böyüyü
console.log("--- Tapşırıq 6 ---");

const x = 12;
const y = 45;
const z = 30;

let biggest = x; // əvvəlcə birincini ən böyük sayırıq

if (y > biggest) {
  biggest = y;
}
if (z > biggest) {
  biggest = z;
}

console.log("Ən böyük ədəd:", biggest);


// 7. Bala uyğun qiymət
console.log("--- Tapşırıq 7 ---");

const score = 84;
let grade;

// Yuxarıdan aşağı yoxlayırıq, ona görə hər şərtdə yalnız alt sərhəd bəs edir
if (score < 0 || score > 100) {
  grade = "Bal 0-100 aralığında olmalıdır";
} else if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

console.log(`Bal: ${score}, Qiymət: ${grade}`);


// 8. switch ilə həftənin günü
console.log("--- Tapşırıq 8 ---");

const dayNumber = 3;

switch (dayNumber) {
  case 1:
    console.log("Bazar ertəsi");
    break;
  case 2:
    console.log("Çərşənbə axşamı");
    break;
  case 3:
    console.log("Çərşənbə");
    break;
  case 4:
    console.log("Cümə axşamı");
    break;
  case 5:
    console.log("Cümə");
    break;
  case 6:
    console.log("Şənbə");
    break;
  case 7:
    console.log("Bazar");
    break;
  default:
    console.log("1-dən 7-yə qədər rəqəm daxil edin");
}


// 9. 1-dən 100-ə qədər cüt ədədlər
console.log("--- Tapşırıq 9 ---");

for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


// 10. 1-dən 100-ə qədər ədədlərin cəmi
console.log("--- Tapşırıq 10 ---");

let sum = 0;

for (let i = 1; i <= 100; i++) {
  sum += i;
}

console.log("Cəm:", sum);


// 11. Faktorial (məsələn: 5! = 1 * 2 * 3 * 4 * 5)
console.log("--- Tapşırıq 11 ---");

const number11 = 5;

if (number11 < 0) {
  console.log("Mənfi ədədin faktorialı yoxdur");
} else {
  let factorial = 1; // vurma olduğu üçün 0-dan yox, 1-dən başlayırıq

  for (let i = 1; i <= number11; i++) {
    factorial *= i;
  }

  console.log(`${number11}! = ${factorial}`);
}


// 12. Sadə ədəd (yalnız 1-ə və özünə bölünür)
console.log("--- Tapşırıq 12 ---");

const number12 = 17;
let isPrime = number12 > 1; // 0, 1 və mənfi ədədlər sadə deyil

for (let i = 2; i < number12; i++) {
  if (number12 % i === 0) {
    isPrime = false;
    break; // bir bölən tapdıqsa, davam etməyə ehtiyac yoxdur
  }
}

if (isPrime) {
  console.log(`${number12} sadə ədəddir`);
} else {
  console.log(`${number12} sadə ədəd deyil`);
}


// 13. Vurma cədvəli
console.log("--- Tapşırıq 13 ---");

for (let i = 1; i <= 10; i++) {
  for (let j = 1; j <= 10; j++) {
    console.log(`${i} x ${j} = ${i * j}`);
  }
  console.log(""); // hər ədəddən sonra boş sətir
}


// 14. Array-də ən böyük və ən kiçik ədəd
console.log("--- Tapşırıq 14 ---");

const numbers14 = [15, 3, 48, -6, 27];

let max = numbers14[0];
let min = numbers14[0];

for (let i = 1; i < numbers14.length; i++) {
  if (numbers14[i] > max) {
    max = numbers14[i];
  }
  if (numbers14[i] < min) {
    min = numbers14[i];
  }
}

console.log("Ən böyük:", max);
console.log("Ən kiçik:", min);


// 15. Array-də ədədi orta
console.log("--- Tapşırıq 15 ---");

const numbers15 = [10, 20, 30, 40];
let total = 0;

for (let i = 0; i < numbers15.length; i++) {
  total += numbers15[i];
}

console.log("Ədədi orta:", total / numbers15.length);


// 16. Array-də təkrarlanan elementlər
console.log("--- Tapşırıq 16 ---");

const numbers16 = [1, 2, 3, 2, 4, 1, 2];
const duplicates = [];

for (let i = 0; i < numbers16.length; i++) {
  for (let j = i + 1; j < numbers16.length; j++) {
    // includes yoxlaması eyni elementi nəticəyə iki dəfə yazmamaq üçündür
    if (numbers16[i] === numbers16[j] && !duplicates.includes(numbers16[i])) {
      duplicates.push(numbers16[i]);
    }
  }
}

console.log("Təkrarlananlar:", duplicates);


// 17. Mənfi ədədləri ayrı array-ə yığmaq
console.log("--- Tapşırıq 17 ---");

const numbers17 = [5, -3, 8, -10, 0, -1];
const negatives = [];

for (let i = 0; i < numbers17.length; i++) {
  if (numbers17[i] < 0) {
    negatives.push(numbers17[i]);
  }
}

console.log("Mənfi ədədlər:", negatives);


// 18. reverse() olmadan array-i tərsinə düzmək
console.log("--- Tapşırıq 18 ---");

const numbers18 = [1, 2, 3, 4, 5];
const reversed = [];

// Sonuncu elementdən birinciyə doğru gedirik
for (let i = numbers18.length - 1; i >= 0; i--) {
  reversed.push(numbers18[i]);
}

console.log("Tərsinə:", reversed);


// 19. İki parametrin cəmini qaytaran function
console.log("--- Tapşırıq 19 ---");

function add(num1, num2) {
  return num1 + num2;
}

console.log(add(7, 8));


// 20. Mətndəki saitlərin sayını qaytaran function
console.log("--- Tapşırıq 20 ---");

function countVowels(text) {
  const vowels = "aeəiıoöuü";
  // "az" İ -> i və I -> ı çevrilməsinin düzgün olması üçündür
  const lowerText = text.toLocaleLowerCase("az");
  let count = 0;

  for (let i = 0; i < lowerText.length; i++) {
    if (vowels.includes(lowerText[i])) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("Azərbaycan"));


// 21. Palindrom (tərsinə oxunanda da eyni olan söz)
console.log("--- Tapşırıq 21 ---");

function isPalindrome(word) {
  const lowerWord = word.toLocaleLowerCase("az");
  let reversedWord = "";

  for (let i = lowerWord.length - 1; i >= 0; i--) {
    reversedWord += lowerWord[i];
  }

  return lowerWord === reversedWord;
}

console.log(isPalindrome("Ana"));   // true
console.log(isPalindrome("kitab")); // false


// 22. Yalnız cüt ədədləri qaytaran function
console.log("--- Tapşırıq 22 ---");

function getEvenNumbers(numbers) {
  const evens = [];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      evens.push(numbers[i]);
    }
  }

  return evens;
}

console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]));