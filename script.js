// function getAverage(arr){
//     let sum = 0;
//     for(let i=0; i<arr.length;1++){
//         sum += arr[i];
//     }
//     return sum / arr.length;
// }
// // 0より大きい数だけで平均を出す関数
// function getPositiveAverage(arr){
//     let sum =0;
//     let count =0;

//     for(let i = 0; i < arr.length; i++){
//         if (arr [i] >=0){
//             sum += arr[i];
//             count++; 
//         }
//     }
//     return sum / count;
// }
// // 50点以上だけ合格として、平均を出す関数
// function getPassAverage(arr){
//     let sum =0;
//     let count =0;

//     for(let i = 0; i < arr.length; i++){
//         if (arr[i] >=50){
//             sum += arr[i];
//             count++;
//         }
//     }
//     return sum / count;
// }

// // 50点以上だけを配列にして返す関数を作ろう
// function getPassList(arr){
//     let result = [];
//      for(let i = 0; i< arr.length; i++){
//         if (arr [i] >=50){
//             result.push(arr[i]);   //配列に追加するためには.push() result =[i]とかは上書きされてしまうだけ
//         }
//          }

//          return result;
// }

// // 配列の中から「偶数だけ」を集めて、新しい配列にする関数
// function getEvenList(arr){
//     let result = [];
//     for(let i = 0; i<arr.length; i++){
//         if (arr [i] %2 ===0){
//             result.push(arr[i]);
//         }

//     }
//       return result;
// }

// //配列の中の「最大値」を返す関数
// function getMax(arr){
//     let max = arr[0];

//     for(let i= 1; i < arr.length; i++){
//         if(arr[i] > max){
//             max =arr[i]
//         }

//     }
//     return max
// }
// //「最大・最小・平均との差」を全部使う練習」
// //最小値を探そう
// function getMin(arr){
//     let min=arr[0];

//     for(let i =1; i<arr.length; i++){
//         if(arr[i] < min)
//         min = arr[i];
//     }
    
//     return min; 
// }
// //最小値と最大値を探そう
// function getMinMax(arr){
//     let min = arr[0];
//     let max = arr[0];

//     for (let i = 1; i < arr.length; i++){
//         if(arr[i] < min){
//             min = arr[i];
//         }
        
//         if(arr[i] > max){
//                 max =arr[i]
//             }
//         }
//     return {
//         min: min,
//         max: max
//     };
// }

// //平均との差　各データが平均からどれくらい離れているか
// function getDiffFromAverage(arr){
//     let sum =0;
    
//     for(let i =0; i<arr.length; i++){
//         sum += arr[i];                //合計を求める
//     }
//     let avg = sum / arr.length;        //平均を出す

//     let result = [];
//     for(let i = 0; i < arr.length; i++){
//         result.push(arr[i] - avg);     //差をpush
 
//    }
//     return result;
// }

// //forの基本
// function sum(arr){
//     let tolal = 0;
//     for (let i =0; i<arr.length; i++){
//         total += arr[i];
//     }
//     return total;
// }

// function getEvenList(arr){
//     let result = [];
//     for (let i =0; i<arr.length; i++){
//         if(arr[i] %2 === 0){
//             result.push(arr[i]);
//         }
//     }
//     return result;
// }

// function max(arr){
//     let max= arr[0]
//     for(let i = 1; i<arr.length; i++){
//         if(arr[i] >= max){
//             max = arr[i];
//         }

//     }
//     return max;

// }

// function getPassList(arr){
//     let result=[];

//     for(let i =0; i<arr.length; i++){
//         if(arr[i] >=50){
//             result.push(arr[i]);

//         }
//     }
//     return result;
// }

// function getEvenList(arr){
//     let result =[]
//     for( let i =0; i<arr.length; i++){
//         if(arr[i] %2===0)
//         result.push(arr[i]); 
// }
// return result;
// }
// //2/16の学習
// for(let i =0; i<= 5; i++){
//     console.log(i);
// }

// function getEvenList(arr){
//     let result=[]
//     for(let i =0; i<arr.length; i++){
//         if(arr[i] %2===0){
//             result.push(arr[i]);
//         }
//     }
//     return result;
// }

// function getPassList(arr){
//     let result=[]
//     for(let i =0; i<arr.length; i++){
//         if(arr[i] >=50){
//             result.push(arr[i]);
//         }
//     }
//     return result;
// }

// function getAverage(arr){
//     let sum=0;
//     for(let i =0; i<arr.length; i++){
//         sum += arr[i];
       
//     } 
//     let avg = sum / arr.length;
//    return avg;
// } 
// console.log( getAverage([10, 20, 30]) );

// function getTotal(arr){
//   let sum = 0;

//   for(let i = 0; i < arr.length; i++){
//     sum += arr[i];
//   }

//   return sum;
// }

// console.log(getTotal([10, 20, 30]));
function doubleArray(arr){
    let result = [];

    for(let i = 0; i < arr.length; i++){
        result.push(arr[i]*2);
    }
    return result;
}
console.log(doubleArray([1,2,3,4]));

function getAverage(arr){
    let sum =0;

    for(let i =0; i < arr.length; i++){
        sum += arr[i];
    }
    return sum / arr.length;
}
console.log(getAverage([80,70,90]))

function judge(arr){
    let avg = getAverage(arr);

    if(avg >= 60){
        return"合格";
    }else{
        return"不合格";
    }
}
console.log(judge([50,60,70]));

function countPass(arr){
    let count = 0;

    for(let i =0; i < arr.length; i++){
        if(arr[i] >= 60){
            count++;
        }
    }
    return count;
}
console.log(countPass([40,70,80,50,90]))

function checkNum(num){
    if(typeof num === "number"){    
    return "OK";
    } else {
    return"NG";
    }
} 

function calc(a,b){
    if(typeof a !=="number" && typeof b !=="number"){
      return"数値を入力してください";
    }

    if(b === 0){
        return "0では割れません";
    }

    return a / b;
}

function safeMinus(a,b){
    if(typeof a !=="number" || typeof b !=="number"){
        return "数値を入力";
    }
    if (a<b){
        return "マイナス不可"
    }

    return a-b
}

function safeMultiply(a,b){
    if(typeof a !=="number" || typeof b !=="number"){
        return"数値を入力";
    }
    if(a===0 || b===0){
        return"0は禁止";
    }

    return a*b;
}

function getMax(arr){
   if(!Array.isArray(arr)){
    return "配列を入力";
   }

   if(arr.length === 0){
    return "データなし";
   }
   let max = arr[0];

   for(let i = 1; i< arr.length; i++){
    if(arr[i] > max){
        max = arr[i];
    }
   }

   return max;
}

function getSum(arr){
  if(!Array.isArray(arr)){
    return "配列を入力"
 }
 if(arr.length ===0){
    return "データなし";
 }
let sum =0;

 for(let i =0; i < arr.length; i++){
   sum += arr[i];
 }
 return sum;
    }

function getMax(arr){
    if(!Array.isArray(arr)){
    return "配列を入力"
 }
 if(arr.length ===0){
    return "データなし";

 }let max = arr[0];

for(let i =1; i < arr.length; i++){
    if(arr[i] > max){
        max = arr[i];
    }      
    }
    return max;
}    
function getMin(arr){
    if(!Array.isArray(arr)){
        return"配列を入力";
    }
    if(arr.length ===0){
        return "データなし"
    }
    let min = arr[0]
    for(let i =1; i< arr.length; i++){
        if(arr[i] < min){
            min = arr[i];
        }
    }
    return min;
}
function getCity(obj){
    if (typeof obj !=="object"){
        return "オブジェクトを入力";
    }

    return obj.city;
}

function getAge(obj){
    if(typeof obj !=="object"){
        return "オブジェクトを入力";
    }
    return obj.age
}
function addCity(obj,city){
    if(typeof obj !=="object"){
        return "オブジェクトを入力";
    }
    obj.city =city;

    return obj;
}

function updateAge(obj,age){
    if(typeof obj !=="object"){
        return "オブジェクトを入力"
    }

    obj.age =age;

    return obj;
}
function addScore(obj,score){
    if(typeof obj !=="object"){
        return "オブジェクトを入力";
    }
    obj.scores.push(score);

return obj;

}
for(let key in book){
    console.log(key);
}

for(let key in book){
    console.log(book[key]);
}
for (let i =0; i< scores.length; i++){
    if(scores[i] >=60){
        console.log(scores[i]);
    }
    
}
for (let i =0; i<scores.length; i++){
    if(scores[i] <60){
        console.log (scores[i])
    }
}

let total = 0;
for(let i =0; i<scores.length; i++){
    total += scores[i]
}
console.log(total);

let total = 0;
for(let i =0; i<scores.length; i++){
    total += scores[i]
}
let average = total/scores.length

console.log (average);

let total=0;

for(let i =0; i<scores.length; i++){
    if(scores[i] >=60){
        total += scores[i]
    }
}
console.log(total);

let max =scores[0];

for(let i =0; i<scores.length; i++){
    if(scores[i] > max){
        max = scores[i]
    }
}
console.log(max);

function getMax(arr){
    
    let max = arr[0];

    for(let i =1; i<arr.length; i++)
        if(arr[i] >max){
            max = arr[i]
        }
    return max;
}

function getSecondmax(arr){
    let max = arr[0];
    let second = arr[0];

    for(let i =1; i<arr.length; i++)
        if(arr[i] >max){
            second = max;
            max = arr[i];
        }else if (arr[i] >second){
            second =arr[i];
        }
    return second;
}

function getMax(arr){
    let max = arr[0];
    for(let i =1; i < arr.length; i++){
        if(arr[i]>max){
             max=arr[i];
    }
        }
       
    return max;
}

function calculateScore(math,english,isBonus){
    let result = math + english;
    if(isBonus){
        result = result + 10;
    }
    return result;
}

function ticketPrice(age,isStudent,isHoliday){
    let result = 1000;

    if(age <=12){
        result = result/2;
    }

    if(isStudent){
        result -=200;
    }

    if(isHoliday){
        result += 300;
    }

    return result;
}
function ticketPrice(age,isStudent,isHoliday){
let result = 1000;

if(age <=12){
    result = result/2;

}else if(age >= 13 && age <= 18){
    result -=200;
}

if(isStudent){
    result -= 100;    
}
if(isHoliday){
    result += 300;
}
return result;

}

function JudgeScore(score){
    if (score >= 90){
        return "A";
    }else if(score >= 80){
        return "B";
    }else if(score >= 70){
        return "C";
    }else {
        return "D";
    }
}