// Loops 
console.log("Hiii...!!");
console.log("Hiii...!!");
console.log("Hiii...!!");

/* Issue in repeating code 
- too much loop work for developer 
-chances of error 
-unable to  count the number of repetion 
-too much work to update the "Hiii...!" to "Hii..!"
*/

/* To solve these issue , we can use loops*/

/* while*/
let  count =10;
while (count >0){
    console.log("Hi!!")
    count--;
}

/* Excersise : print counting from 1 to 10;*/


 num =0;
while (num!=10){
    console.log(num+1);
    num++;
}


/*Print all even numbers till 25*/

/*um =0;
while(num < 25){
    if( num % 2==0)
        console.log(num);
    num++;
}
    */

 num =0;
while(num < 25){
    if( num % 2==0)
        console.log(num);
  num+=2;
}
//0(25/2) or 0(13)

/* Exercise : Print Number from 10 to 1 */
/* infinite loops 
count =10;
while (count !=0){
    console.log(count);
    count++;
}
    */
count =10;
while (count !=0){
    console.log(count);
    count--;
}

    console .log("Countdown from to 10 to 1");
    num =10;
    while (num !=0){
        console.log (num);
        num--;
        // O(0)
    }



    //For  Loop 
  //Print "Hii" 10 times 
  for(let i=0;i<0;i++){
    console.log("Hii");
  }
  //Time Complexity ->0(10);
  /* Print counting from 1 to  10*/
   num =10;
    while (num !=0){
        console.log (num);
        num++;
        // O(10)

    }
    

//Time Complexity ->0(n)or 0(4n)

  /* Print multiples of 3 only upto 50--> print 3,6 9, 48*/
n=50;
let i;
for (i=0;i<n;I++); // no curly braces{} are required to execute the single statement 
// we can use a varible already decleared inside for loop(i)
if(i%3==0);
console .log(i);
 
// Time complexity :O(n)
n=50;
for (i=3;i<n;i++);


  /*  Print squares of each number from 20 to 35 */
  let n=15;
  let start =20;
   for (let i=start;i<=start +n;i++){
    console.log(i*i);
    //console/log(i**2);
   }
   //Time Complexity ->0(n)=>[(Start+n)-Start]

   /* Task : Print table of 5 using for loop*/
    num =5;
    let num =10;
    for (let i =1 ;i<=10;i++){
        console.log(num+"*"+i+"="+num*i);

    }



//TC=0(10)
/* Find sum of first 100 numbers print it */
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;// sum =1+2 +3+4....+100
}
console.log("Sum of the first 100 numbers is:", sum);


/* Conditions related extra things */

/* Read about shortcircuiting in JS */



/*
git status
git add 
git status
git commit -m" a good message about this lectire"
*/