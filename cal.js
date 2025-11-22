let previos;
function fn0(){
previos=document.getElementById('display').innerHTML;
document.getElementById('display').innerHTML=previos+0;
}
function fn1(){
previos=document.getElementById('display').innerHTML;
document.getElementById('display').innerHTML=previos+1;
    }
function fn2(){
previos=document.getElementById('display').innerHTML;
document.getElementById('display').innerHTML=previos+2;
        } 
        
function fn3(){
previos=document.getElementById('display').innerHTML;
document.getElementById('display').innerHTML=previos+3;
            }          
function fn4(){
previos=document.getElementById('display').innerHTML;
document.getElementById('display').innerHTML=previos+4;
                }
function fn5(){
previos=document.getElementById('display').innerHTML;
document.getElementById('display').innerHTML=previos+5;
            }     
 function fn6(){
 previos=document.getElementById('display').innerHTML;
document.getElementById('display').innerHTML=previos+6;
                  }        
function fn7(){
previos=document.getElementById('display').innerHTML;
document.getElementById('display').innerHTML=previos+7;
                  }               
function fn8(){
previos=document.getElementById('display').innerHTML;
document.getElementById('display').innerHTML=previos+8;
                }   
 function fn9(){
previos=document.getElementById('display').innerHTML;
document.getElementById('display').innerHTML=previos+9;
                                    }    
function fners(){
    previos=document.getElementById('display').innerHTML; 
    let erse=previos.slice(0,-1);
    document.getElementById('display').innerHTML=erse;
} 
let fsave=0;
let op=0; 

function fnAD(){
 fsave=document.getElementById('display').innerHTML;
 document.getElementById('display').innerHTML=0;
 op=1;
}  
function fnSB(){
    fsave=document.getElementById('display').innerHTML;
    document.getElementById('display').innerHTML=0;
    op=2;
   }             
   function fnDI(){
    fsave=document.getElementById('display').innerHTML;
    document.getElementById('display').innerHTML=0;
    op=3;
   }
   function fnMT(){
    fsave=document.getElementById('display').innerHTML;
    document.getElementById('display').innerHTML=0;
    op=4;
   }
   
   function fnEQ(){
    let ssave=document.getElementById('display').innerHTML;
    if(op == 1){
        document.getElementById('display').innerHTML=parseInt(fsave) + parseInt(ssave);
    }
    else if(op == 2){
        document.getElementById('display').innerHTML=parseInt(fsave) - parseInt(ssave);
    }
     else if(op == 3){
        document.getElementById('display').innerHTML=parseInt(fsave) / parseInt(ssave);
    }
   else if(op == 4){
        document.getElementById('display').innerHTML=parseInt(fsave) * parseInt(ssave);
    }
    else{
        document.getElementById('display').innerHTML='Invalid Input';
    }
    
   }
   function fnAC() {
    document.getElementById('display').innerHTML="0";
    op=0;
}