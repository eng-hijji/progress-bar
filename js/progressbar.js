const next=document.querySelector('.next');
const prev=document.querySelector('.prev');
let result=0;
const bar=document.querySelector('.bar0');
next.addEventListener('click',()=>{
  if(result>=0&&result<4){
  result++;
bar.classList.add(`bar${result}`);
console.log(result)
}
})
prev.addEventListener('click',()=>{
  if(result>0&&result<=4){
  
    bar.classList.remove(`bar${result}`)
      result--;
  }
})
