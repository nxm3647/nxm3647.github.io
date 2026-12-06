import {animate,inView,stagger} from 'motion';

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

if(!reduced){
  const meshPaths=[
    {
      sel:'.mesh-orb-1',
      kf:{
        x:['-4vw','28vw','12vw','-10vw','-4vw'],
        y:['-4vh','14vh','34vh','10vh','-4vh'],
        scale:[1,1.18,.94,1.12,1],
        rotate:[0,28,-18,14,0]
      },
      duration:14
    },
    {
      sel:'.mesh-orb-2',
      kf:{
        x:['4vw','-26vw','-8vw','16vw','4vw'],
        y:['0vh','24vh','-12vh','18vh','0vh'],
        scale:[1,.92,1.2,.96,1],
        rotate:[0,-32,20,-12,0]
      },
      duration:17
    },
    {
      sel:'.mesh-orb-3',
      kf:{
        x:['0vw','24vw','-18vw','10vw','0vw'],
        y:['4vh','-24vh','-6vh','16vh','4vh'],
        scale:[1,1.16,.9,1.1,1],
        rotate:[0,24,-26,10,0]
      },
      duration:20
    },
    {
      sel:'.mesh-orb-4',
      kf:{
        x:['0vw','-20vw','20vw','-8vw','0vw'],
        y:['0vh','-18vh','18vh','-10vh','0vh'],
        scale:[1,1.14,.92,1.16,1],
        rotate:[0,-20,24,-14,0]
      },
      duration:23
    }
  ];

  for(const orb of meshPaths){
    const el=document.querySelector(orb.sel);
    if(el){
      el.dataset.motion='1';
      animate(el,orb.kf,{duration:orb.duration,repeat:Infinity,ease:'easeInOut'});
    }
  }

  const heroItems=document.querySelectorAll('.hero-copy > *');
  if(heroItems.length){
    animate(heroItems,{opacity:[.01,1],y:[14,0]},{duration:.55,delay:stagger(.06),ease:[.22,1,.36,1]});
  }

  const portrait=document.querySelector('.hero-portrait');
  if(portrait){
    animate(portrait,{opacity:[.01,1],scale:[.97,1],y:[12,0]},{duration:.7,delay:.1,ease:[.22,1,.36,1]});
  }

  inView('[data-reveal]:not(.hero-copy):not(.hero-portrait)',el=>{
    animate(el,{opacity:[.25,1],y:[14,0]},{duration:.48,ease:[.22,1,.36,1]});
  },{margin:'0px 0px -36px 0px'});
}
