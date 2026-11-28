// // single line comment
// /*
// multiple line comment
// */ 
// // varriable : var , let, const
// /*
// variable syntax:

// var/ let/const   variable name = variable value



// */ 

// //  js sincronyce ja line ba line kaj  kore jeita last takbe seita hwbe

// // = asinment operator
// var my_name = "tayon"
// console.log(my_name)


// // var : redeclear/reassign / global scope
// // const : no redeclear/ no reassign/ blcok scope      ( fixed )



// var number = 20;
// number = 100;   

// {
//     // global scope sobjaigai teke acces kora jai
//     console.log(number)
// }

// // let : No redeclear/reassign/ blcok scope

// let num = 30;
// // let num =40    no redeclear
// num = 50;


//  console.log(num)

// //  blcok scope
// /*
// {
//     console.log(num)
// }

// {
//     let roll = 5;

// }
// console.log(roll)
// */
// console.warn("this is a dangerous")
// console.error("this is a errror")
// console.table([1,2])

// let no;
// no=299;
// console.log(no)
// /* js data types 2 : 
//  1 : primitive  : 1.string  2.number 3.boolean 4.undefiend 5.null 6.bigint 7.symbol;
//  2 : non primitive : 1.Array 2.Object 3.Function;
// */
// // 1: string  :"" single otoba double cotteion used"
// let nameIs  = "tayon";
// console.log(typeof nameIs)
// // numbe : + - jekono number 
// let numOne = +27343366;
// console.log(typeof numOne)
// // boolean  : True  And False
// let bollean = false;
// console.log(typeof bollean)
// // undefiend  :  valu pass na korle 
// let undefiend ;
// console.log(typeof undefiend)
// // Null : Faka jaigai ja  next eh korar jonno  ; eikhane object show kore js er bug
// let nullOne = null;
// console.log(typeof nullOne) 
// // bigint: boro songka show korar jonno ; laste n dite hwbe 
// let bigInt = 22222222222222222n;
// console.log(typeof bigInt)
// // symboll  : compaire kora; == value cheak   ; === value and data type cheak ; True False ahse
// let symbolOne = 1;
// let symbolTwo = 1;
// console.log(typeof symbolOne == symbolTwo)
// //  value vitore value asine kore   `backtik sinnw diye
// let a = 100;
// let myName = "Tayon Chakma";
// let info =`my registraion number is a :  ${a}
//  my roll is : ${a}` ;
// let fullName = `my name is : ${myName}`;
// console.log(info);
// console.log(fullName);

// //  Condition :
// /*
// if (Condition){
// /code
// }else{
// /code 
//    }

// */ 
// let b = 50;
// let c = 90;// let d  = 5t e = 70;

// if(c<b && d>e){
//     console.log("This is a Wrong");
// } else{
//     console.log("this is a True");
// }

// let f = 30;
// let g = 20;
// if (a>b){
//     console.log("A is a big Number");
// }else{
//     console.log("B is a big")
// }


// let numberOne = Number(prompt("enter your first number"));
// let numberTwo = Number(prompt("enter your 2nd number"));
// let a = numberOne+numberTwo;
// console.log(a)

//  ternary operator
// let person = 29;
// console.log(person>=18 ? "vote dite parbe": "vote dite  parbe na")
// let country = "bangladesh";
// let i;
// for(i= 0; i<5;i++){
//     console.log(country,i)
// }

// // funtion : reuseablle blcok of code
// function add (a,b){
//     let c = a-b;
//     return c;
// }
// let result = add(10,5);
// console.log(result)

// // function declearation    , function expression

// let veiwmyname = function(a,b){
//     let c = a*b;
//     return c;
// }
// let myName = veiwmyname(10,2);
// conso=[][;le.log('\\)]'[p]'

// Arro Function



// let arrowfunction =()=>{
//     console.log("helo")
// }
// arrowfunction();

// let arrowadd  =()=>{
//     c = 10+60;
//     return c;

// }
// console.log(arrowadd());


// let myNameis =()=>{
//     c = "My name is Tayon Chakma"
//     return c;
// }
// console.log(myNameis());



// // arrow functin 1 line code run kora jai   
// let  number =()=>
//     console.log("hello ")

// number()
// //  iife    imedetly invole function expretion

// (()=>{
//     console.log("this is a iife function")
// })()

// (()=>{
//     console.log("this is a my first iife fuction  program");
// })()


// let myName = function(){
//     return("my name is Tayon Chakma")
// }
// let myAge = function(){

//     let age = myName()+ "my age is  22 years old";
//     return age;

// }
// console.log(myAge())


// let number =function(){
//     return 5;
// }
// let numtwho= function(){
//     c = number() + 3;
//     return c;

// }
// console.log(numtwho())

// coll back function;


// let a = function(n){
//     return n;
// }
// let b = function(n)
// {
//     return n;
// }
// let sum = function(a,b){
//     c = a(20) + b(30);
//     return c;
// }
// console.log(sum(a,b))










// let a = function(t){
//   return t;
// }

// let b = function(f){
//     return f;
// }
// let sum=function(c,d){
//     c = a(20)+b(30);
//     return c;
// }
// console.log(sum(a,b));


// let number = [10,20 ,30,40];
// let numberOne =[50,60,70,80];
// console.log(...number);
// console.log(...number,...numberOne)



// // array distracring  
// let number = [20, 30 ,40 ];
// let [n1, n2, n3]=number;
// console.log(n2)

// let people ={
//     name:"tayon",
//     age : 22,
//     id: 20
// }
// let {name,age,id,} = people;
// console.log(id)

// let number = [12,30,20];
// sum =0;
// for(i=0;i<number.length;i++){
//     sum = sum + number[i];
// }
// console.log(sum);



// arry reduce method  ;
// let number = [30,40,50,60];
//  let add = number.reduce((acc,cur)=>{
//  return acc+cur;
// })

// console.log(add)



// let number =[5,5,6,6,90];
// function additionAll(...number){
//  return number.reduce((acc,cur)=>{
//     return acc+cur;
// },0)
// }

// console.log(additionAll(...number));



// array filter

// let array = [200,300,400,5000];
// console.log(array.filter((i)=>{
//     return i>=100;
// }))

// let number = [300,400,50];
// // console.log(number.filter((i)=>{
// // return i>=300;
// // })

// // )
// console.log(number.find((store)=>{
// return store == 400;
// }))
