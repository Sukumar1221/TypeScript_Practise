/*
var x=10;
console.log(x)
*/

/*
Scope
Functional Scope vs Blocked Scope

*/
//Functional Scope--Variables declared with var are accessible anywhere inside the function
//Can lead to unexpected behaviour because they are not limited to blocks (if, for, etc.)
 
/*function funcScope()
{
 if(true)
 {
    var x=20;
    //console.log(x)
 }
//console.log(x)
}

funcScope()
*/
//Blocked Scope---Variables are only accessible inside the block {} where they are declared
//Safer and more predictable than var.

/*function blockScope()
{
if(true)
{
  var name="Sukumar"
  let city="hyderabad"
  const value=20
  console.log("Name of the city" +city)
  console.log("Value is : "+value)

}
console.log("Value is : "+value) //Blocked Scope
console.log("Name of the city" +city)//Blocked Scope
console.log(name); //Functional Scope
}
blockScope()
*/
//declaration using var-functional scope
//var x;
//console.log(x)
//declartion using let and const
/*let x;
//const y; value should be intialized
console.log(x);
*/

//Redeclaration possible using var
/*var city="New York"
var city="America"
console.log(city)
*/

//Redeclaration is not possible using let and const
/*const city="America"
 city="New York"
console.log(city) 
*/

//Reintisialation
/*let x=20
x=30
console.log(x)
const num;
num = 30;
console.log(num);
*/

let a;
console.log(a)
a=10;
console.log(a)



