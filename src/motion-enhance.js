import {animate,inView} from 'motion';
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 inView('[data-reveal]',el=>{animate(el,{opacity:[.55,1],transform:['translateY(10px)','translateY(0px)']},{duration:.45,ease:'easeOut'});});
}
