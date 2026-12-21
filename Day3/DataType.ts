/*
1)Primitive Data Type
number
boolean
null 
undefined
void
String

2) Non-Premitive Data Types(Objects)
Array
Class
Function
Interface
Touple etc..
*/
let weight:number=20;
let price:number=50.00;

console.log("weight is :"+ weight);
console.log("Price is :"+price);

//boolean
let isStudent:boolean=true;
let hasJob:boolean=false;
console.log("is a Student ? :" +isStudent )
console.log("Has a Job : "+hasJob)
console.log(typeof(isStudent));

//String
/*
singlequote('')
doubleQuote("")
backtick(``)

*/
let firstName:String="Sukumar"
let lastName:String='Chokkapu'
//console.log('Hello',firstName,lastName)
let greeting:String=`Hello ${firstName} ${lastName}`;
console.log(greeting)

/*
Any
*/
let value:any="Welcome"
console.log(value)
console.log(typeof(value))
value=20;
console.log(value)
console.log(typeof(value))
value=true;
console.log(value)
console.log(typeof(value))

/*
void
*/

/*function sum():void
{
    let x:number=10;
    let y:number=20;
    console.log("sum of two numbers :"+(x+y))
}

sum()
*/

function addTwoNumber(x:number,y:number):number
{

  return (x+y);


}

let total:number=addTwoNumber(100,20)
console.log(total)

let nullValue:null=null;
console.log(nullValue)

/*
Union
*/
let id:number | String | boolean

id='123welcome';
id=true;
id=123;
console.log(id)







