/*
  Regular Expression

  - replace
  - replaceAll
*/

// let txt = "We Love Programming And @ Because @ Is Amazing";

// console.log(txt.replace("@","java-script"));
// console.log(txt.replaceAll("@","java-script"));

// let re = /@/ig;

// console.log(txt.replace(/@/ig,"java-script"))

// document.querySelector(".dn").onclick  = function (){
//     let phoneInput  = document.querySelector(".text").value;
//     let phoneInputRe = /\(\d{5}\)\s\d{3}-\d{4}/ig; // (1234) 567-8910
//     let validation = phoneInputRe.test(phoneInput); 
//     if (validation == false){
//         return false
//     }
//      return true
// }

/*
  Regular Expression
  - Challenge
*/

// let url1 = 'elzero.org';
// let url2 = 'http://elzero.org';
// let url3 = 'https://elzero.org';
// let url4 = 'https://www.elzero.org';
// let url5 = 'https://www.elzero.org:8080/articles.php?id=100&cat=topics';

// let re = /\w+:*\/*.\w+.\w+.\w+(:\d+\/\w+.\w+\?\w+=\d+&\w+=\w+)*/ig;

// console.log(url1.match(re));
// console.log(url2.match(re));
// console.log(url3.match(re));
// console.log(url4.match(re));
// console.log(url5.match(re));