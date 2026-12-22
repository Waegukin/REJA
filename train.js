function getSquareNumbers(numbers) {
  return numbers.map((num) => ({
    number: num,
    square: num * num,
  }));
}

console.log(getSquareNumbers([1, 4, 7, 9]));

// // L Task

// function reverseSentence(text) {
//   return text
//     .split(" ")
//     .map((word) => word.split("").reverse().join(""))
//     .join(" ");
// }

// console.log(reverseSentence("omon boling oyga uching")); // "nomo gnilob agyo gnihcu"

// //  K Task

// function countVowels(text) {
//   const matches = text.match(/[aeiou]/gi);
//   return matches ? matches.length : 0;
// }

// console.log(countVowels("string")); // 1

//  F Task
// function findDoublers(word) {
//   for (let i = 0; i < word.length - 1; i++) {
//     if (word[i] === word[i + 1] || word.slice(i + 1).includes(word[i])) {
//       return true;
//     }
//   }

//   return false;
// }

// console.log(findDoublers("helo")); // true

// ///  E Task

// function aylantir(ADAM) {
//   const harf = ADAM.split("");
//   const teskari = harf.reverse();
//   const jamla = teskari.join("");
//   console.log(jamla);
// }

// aylantir("ADAM");

// D Task
//======================================
// Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul.
// Har bir method ishga tushgan vaqt ham log qilinsin.
// MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!
//========================================

// function getCurrentTime() {
// 	const now = new Date()
// 	const pad = (value) => String(value).padStart(2, '0')

// 	return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`
// }

// class shop {
// 	constructor(non, gosht, sut) {
// 		this.non = non

// 		this.gosht = gosht

// 		this.sut = sut
// 	}

// 	qoldiq() {
// 		const vaqt = getCurrentTime()

// 		return `Hozir ${vaqt} da ${this.non} ta non, ${this.gosht} kg gosht va ${this.sut} l sut mavjud`
// 	}

// 	qabul(non, gosht, sut) {
// 		const vaqt = getCurrentTime()

// 		this.non += non

// 		this.gosht += gosht

// 		this.sut += sut

// 		console.log(
// 			`Mahsulotlar qabul qilindi, dokonda ${this.non} ta non, ${this.gosht} kg gosht ${this.sut} l sut bor, qabul vaqrti:${vaqt},`,
// 		)
// 	}

// 	sotish(non, gosht, sut) {
// 		const vaqt = getCurrentTime()

// 		if ((this.non > non, this.gosht > gosht, this.sut > sut)) {
// 			this.non -= non

// 			this.gosht -= gosht

// 			this.sut -= sut

// 			console.log(
// 				`Dokondandan ${non} non , ${gosht} kg gosht , ${sut} l sut sotildi va qoldiq ${this.non}non ${this.gosht} kg gosht ${this.sut} l sut ,`,
// 			)
// 		} else {
// 			console.log(`sizning balansingiz yetarli emas: ${this.non} ta `)
// 		}
// 	}
// }

// const shop1 = new shop(4, 3, 5)

// shop1.sotish(2, 2, 2)

//============================  bu mustaqil yozilgan  ish   togrilangan varyant pastda ===================================================================================
//===============================================================================================================
//===============================================================================================================

// const moment = require('moment')

// class shop {
// 	constructor(non, gosht, sut) {
// 		this.non = non
// 		this.gosht = gosht
// 		this.sut = sut
// 	}

// 	qoldiq() {
// 		const vaqt = moment().format('YYYY-MM-DD  HH:mm')
// 		const natija = `Hozir ${vaqt} da ${this.non} ta non,  ${this.gosht} kg gosht va  ${this.sut} l sut mavjud`
// 		return natija
// 	}

// 	qabul(mahsulot, soni) {
// 		const vaqt = moment().format('YYYY-MM-DD  HH:mm')
// 		if (mahsulot === 'non') {
// 			this.non += soni
// 			console.log(`Hozir ${vaqt} da ${soni}ta non qabul qilindi!`)
// 		} else if (mahsulot === 'gosht') {
// 			this.gosht += soni
// 			console.log(`Hozir ${vaqt} da ${soni}kg gosht qabul qilindi!`)
// 		} else if (mahsulot === 'sut') {
// 			this.sut += soni
// 			console.log(`Hozir ${vaqt} da ${soni}l sut qabul qilindi!`)
// 		} else {
// 			console.log(`Hozir ${vaqt} da bunday mahsulot qabul qilinmaydi!`)
// 		}
// 	}

// 	sotish(mahsulot, soni) {
// 		const vaqt = moment().format('HH:mm')

// 		if (mahsulot === 'non') {
// 			if (this.non >= soni) {
// 				this.non -= soni
// 				console.log(`Hozir ${vaqt} da ${soni}ta non sotildi!`)
// 			} else {
// 				console.log(
// 					`Hozir ${vaqt} da dokonda yetarli non yo'q (bori: ${this.non}ta)`,
// 				)
// 			}
// 		} else if (mahsulot === 'gosht') {
// 			if (this.gosht >= soni) {
// 				this.gosht -= soni
// 				console.log(`Hozir ${vaqt} da ${soni}kg gosht sotildi!`)
// 			} else {
// 				console.log(
// 					`Hozir ${vaqt} da dokonda yetarli gosht yo'q (bori: ${this.gosht}kg)`,
// 				)
// 			}
// 		} else if (mahsulot === 'sut') {
// 			if (this.sut >= soni) {
// 				this.sut -= soni
// 				console.log(`Hozir ${vaqt} da ${soni}l sut sotildi!`)
// 			} else {
// 				console.log(
// 					`Hozir ${vaqt} da dokonda yetarli sut yo'q (bori: ${this.sut}l)`,
// 				)
// 			}
// 		} else {
// 			console.log(`Hozir ${vaqt} da bunday mahsulot mavjud emas!`)
// 		}
// 	}
// }

// const shop1 = new shop(4, 3, 5)

// //. C Task
// function checkContent (aka9, aka0) {
//  if (aka9.length === aka0.length) {
//   for (let i = 0; i < aka9.length; i++) {
//     if (!aka0.includes(aka9[i])) {
//       return false
//     } else {
//       return true
//     }
//   }
// } else{
//   return false
// }
// }

// console.log(checkContent ('mashaqqqat', 'qatqashma'))

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// //.    B Task
// function countDigits(str) {
//   let count = 0
//   for (let i = 0; i < str.length; i++) {
//      if (/[0-9]/.test(str[i])) {
//       count++
//      }
//   }
//   return count;
// }
// console.log(countDigits("ds2fsd34d5x676d"));

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// //     A Task

/* function countLetter(letter, word) {
  return word.split("").filter((harf) => harf === letter).length;
}

console.log(countLetter("e", "engineer")); */ // 3

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// NodeJS event loop va Callback functionlar

/* console.log("Jack Ma maslahatlari");
const list = [
  "yaxshi talaba bo'ling",  // 0-20
  "to'g'ri boshliq tanlang va ko'proq xato qiling", // 20-30
  "o'z ustizda ishlashni boshlang", // 30-40
  "siz kuchli bo'lgan narsalarni qiling", // 40-50
  "yoshlarga investitsiya qiling", // 50-60
  "endi dam oling, foydasi yo'q endi", // 60
];

function maslahatBering(a, callback)  {
  if (typeof a !== "number") callback("insert a number", null);
  else if (a <= 20) callback(null, list[0]);
  else if (a > 20 && a <= 30) callback(null, list[1]);
  else if (a > 30 && a <= 40) callback(null, list[2]);
  else if (a > 40 && a <= 50) callback(null, list[3]);
  else if (a > 50 && a <= 60) callback(null, list[4]);
  else {
    setTimeout(function () {
      callback(null, list[5]);
    }, 5000);
  }
}
console.log("passed here 0");
maslahatBering(65, (err, data) => {
  if(err) console.log('ERROR:', err);
console.log("javob:",data);
});
console.log("passed here 1"); */

// Asynchronus functionlar

/* console.log("Jack Ma maslahatlari");
const list = [
  "yaxshi talaba bo'ling",  // 0-20
  "to'g'ri boshliq tanlang va ko'proq xato qiling", // 20-30
  "o'z ustizda ishlashni boshlang", // 30-40
  "siz kuchli bo'lgan narsalarni qiling", // 40-50
  "yoshlarga investitsiya qiling", // 50-60
  "endi dam oling, foydasi yo'q endi", // 60
];

async function maslahatBering(a)  {
  if (typeof a !== "number") throw new Error("insert a number");
  else if (a <= 20) return list[0];
  else if (a > 20 && a <= 30) return list[1];
  else if (a > 30 && a <= 40) return list[2];
  else if (a > 40 && a <= 50) return list[3];
  else if (a > 50 && a <= 60) return list[4];
  else {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
      resolve(list[5]);
    }, 5000);
    });
  }
} */

// call via then/catch
// console.log("passed here 0");
// maslahatBering(65)
//   .then((data) => {
// console.log("javob:",data);
// })
// .catch((err) => {
//   console.log("ERROR:",err);
// });
// console.log("passed here 1");

// call via asyn/await
/* async function run() {
  let javob = await maslahatBering(25);
  console.log(javob);
  javob = await maslahatBering(70);
   console.log(javob);
  javob = await maslahatBering(41);
}
run();*/
