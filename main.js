// For1. k va n butun sonlari berilgan (n > 0). k sonini n marta chiqaruvchi programma tuzilsin.

// let k = 20;
// let n = 3;
// if (n > 0) {
//   for (let i = 0; i < n; i++) {
//     console.log(k);
//   }
// } else {
//   console.log("n soni 0 dan katta bo'lishi kere");
// }

// For2. Bir kg konfetning narxi berilgan (haqiqiy son). 0.1, 0.2, …, 0.9, 1 kg konfetni narxini chiqaruvchi programma tuzilsin.

// let kanfetnarxi = 40000;

// for (let i = 1; i <= 10; i++) {
//   let kg = i / 10;
//   let jamiNarx = kg * kanfetnarxi;
//   console.log(kg + " kg konfet narxi: " + jamiNarx + " so'm");
// }

// For3. A va B butun soni berilgan (A < B). A va B sonlari orasidagi barcha butun sonlarni chiqaruvchi programma tuzilsin. Bunda har bir son o'zining qiymaticha chiqarilsin. Ya'ni 3 soni 3 marta chiqariladi.

// let a = 2;
// let b = 5;

// for (let i = a; i <= b; i++) {
//   for (let j = 0; j < i; j++) {
//     console.log(i);
//   }
// }
// For4. Sonning bo’luvchilarini topish;

// let a = 60;
// for (let i = 1; i <= a; i++) {
//   if (a % i === 0) {
//     console.log(i);
//   }
// }

//  for5 tub sonni topish

// let n = 38;
// let i = 2;
// for (; i <= Math.sqrt(n); i++) {
//   if (n % i === 0) {
//     break;
//   }
// }
// if (i > Math.sqrt(n) && n > 1) {
//   console.log(n + "  tub son");
// } else {
//   console.log(n + "  tub emas");
// }

// daftar orqasidagi kabi karra jadvalini chiqarib kelish

// for (let i = 2; i <= 9; i++) {
//   for (let a = 1; a <= 10; a++) {
//     console.log(`${i} x ${a} = ${i * a}`);
//   }
// }
