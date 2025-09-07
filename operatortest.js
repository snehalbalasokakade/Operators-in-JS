//1)Arithmetic operator 
let a = 10 ;
let b = 5;

console.log("a=",a , "b=", b); // op a=10 b=5
console.log("a + b = ", a+b); //+ operator
console.log("a - b = ", a-b); //- opertor
console.log("a * b = ", a*b); //* operator
console.log("a / b = ",  a/b); // /operator

console.log("a % b = ", a%b); // Modulus % op 0
console.log("a ** b = ", a**b); // Exponential 10**5

//2)Unary Operators
//Increament and Decrement operator
//pre increment operator
console.log("++a =", ++a); //op 11
console.log("++a + ++b = ",++a + ++b);// op 18

let c = 2;
let d = 4;
//post increment
console.log("c++ =", c++); //op 2
console.log("c++ + d++ = ",c++ + d++);//op 7

console.log("c =", c);
console.log("d =", d);
//pre decrement operator
console.log("--c + --d = ", --c + --d); //--4 + --5 =3+4=op 7

//post decrement operator
let x=6;
let y=7;
console.log("x-- + y-- =",x-- + y--);//6+7=op 13 

//3) Assignment Operators 1)	= , +=, -=, *=, /= , %=, **=

let k = 5;// = equal to operator
console.log("k =", k); 

// k += 4; //k=k+4=5+4=9  //+= Oprator
// console.log("k += ", k);

// k -= 4; //k=k-4=5-4=1  //-= Oprator
// console.log("k -= ", k);

// k *= 4; //k=k*4=5*4=20  //*= Oprator
// console.log("k *= ", k);

// k /= 4; //k=k/4=5/4=1.25  ///= Oprator
// console.log("k /= ", k);

// k %= 4; //k=k%4=5%4=1 //%= Oprator
// console.log("k %= ", k);

k **= 4; //k=k**4=5**4= 5*5*5*5=625 //**= Oprator
console.log("k **= ", k);

//4) Comparison Operators == ,!=, === , !== , -	>, >= , < , <=

let p = 5;
let q = "5";
//equal to operator ==
//p is "number" q is "string" but both have same value so output is true
//both variables have different datatypes but same values then output is "true"
console.log(" p == q ",p == q); //true

//Not equal to operator !=
console.log(" p != q ",p != q); //false


//Equal to & type === (Strictly equal to) 
//p has data type number and q has data type string so op is false
//both variables have different datatypes but same values then output is "false"
console.log(" p === q ",p === q); // false

//Not Equal to & type !== (Strictly not equal to)
console.log(" p !== q ",p !== q); //true

//> greter than
console.log(" p > q ",p > q); // false
//>= greter than equal to
console.log(" p >= q ",p >= q); // true

// < less than equal to 
console.log(" p < q ",p < q); // false
// <= less than eual to
console.log(" p <= q ",p <= q); // true

//5) Logical Operator
//LOGICAL AND  && , OR || and NOT !

let m = 6;
let n = 5;

console.log("cond1 && cond2 ", m>n && m===6); //true
console.log("cond1 || cond2 ", m<=n || n!=5); //F || T op false
console.log("(6 > 8)", !(m==8)); //true

//6)Ternary Operators
let num1 = 30;
let num2 = 50;
num = num1>num2 ? "30 is smaller number" : "50 is Larger Number";
console.log(num);