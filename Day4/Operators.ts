/*

Operators
    ||
    Arithematic
    Assignment
    Relational/Comparision Operators
    Logical Operators
    Ternary Operators

*/

//Arithematic
let a:number=2,b:number=10;

console.log('=======Arithematic Operators========')

/*console.log(a+b);//30
console.log(b-a);//10
console.log(a*b);//200
console.log(5**2);//25
*/
console.log((a/b));//2

console.log(a%b);//0


//Assignment Operator

a=20;
b=40;
console.log('========Assignment Operators=======')
console.log(a+=5);//25
console.log(a-=4);//21
console.log(a*=7);//147
console.log(b%=a);

//Relational Operators(>,<,<=,>=,!=,==,===)
//It compares the values of the variable and return in the form of boolen(true/false
a=10;
b=10;
console.log('======Relational Operators======')
console.log(a>=b);
console.log(b<a);
console.log(a==b);
console.log(a===b)
console.log(a!=b);
console.log(a<=b);

//Dif b/w == or ====(Strictly)

let ageofStu:any=10;
let stuNum:any="10"

console.log(ageofStu==stuNum);
console.log(ageofStu===stuNum);

//Logical Operators
//&&,||,!=
/*
a     b      &&    ||   !a
true  true   true  true false
true  false  false true false
false true   false true true
false false  false false true
*/

let b1:boolean=true;
let b2:boolean=false;
console.log((b1&&b2));
console.log(b1||b2);
console.log(!b1)
