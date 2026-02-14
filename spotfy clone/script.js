console.log("Welcome");
let songindex=0;
let audioElement = new Audio('1.mp3');
let masterplay= document.getElementById('masterplay');
let myprogressbar=document.getElementById('myprogressbar');
let gif=document.getElementById('gif');
let mastersongname=document.getElementById('mastersongname');
let songitem=Array.from(document.getElementsByClassName('songitem'));


let songs=[
    {
        songName:"Warrior",filepath: "1.mp3",coverpath:"cover1.jpg"
    },
      { songName:"Blue Eyes",filepath: "2.mp3",coverpath:"cover2.jpg"
    } ,
     {
        songName:"Senorita",filepath: "3.mp3",coverpath:"cover3.jpg"
    },

      {
        songName:"Closer",filepath: "4.mp3",coverpath:"cover4.jpg"
    },
      {
        songName:"Despacito",filepath: "5.mp3",coverpath:"cover5.jpg"
    },
      {
        songName:"Ncs",filepath: "6.mp3",coverpath:"cover6.jpg"
    },
    
]
songitem.forEach((element,i)=>{
  
element.getElementsByTagName("img")[0].src= songs[i].coverpath;
element.getElementsByClassName("songname")[0].innerText=songs[i].songName;
})
masterplay.addEventListener('click',()=>
{
  if(audioElement.paused || audioElement.currentTime<=0){
    audioElement.play();
    masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');
    gif.style.opacity=1;
  }
  else{
  audioElement.pause();
  masterplay.classList.remove('fa-pause-circle');
    masterplay.classList.add('fa-play-circle');
    gif.style.opacity=0;
  }

})

//audioElement.play();
audioElement.addEventListener('timeupdate',()=>{
  console.log('timeupdate');
  progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
  
  myprogressbar.value=progress;

})
myprogressbar.addEventListener('change', ()=>{
  audioElement.currentTime=(myprogressbar.value * audioElement.duration)/100;
})
const makeallplays=()=>{
  Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
    element.classList.remove('fa-pause-circle');
    element.classList.add('fa-play-circle');
  })
}
Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
  element.addEventListener('click',(e)=>
  {

makeallplays();


songindex=parseInt(e.target.id);
e.target.classList.remove('fa-play-circle');
e.target.classList.add('fa-pause-circle');
mastersongname.innerText=songs[songindex].songName;
audioElement.src=`${songindex+1}.mp3`;
audioElement.currentTime=0;
audioElement.play();
 masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');

  })
})
document.getElementById(`next`).addEventListener('click',()=>{
  if(songindex>=5){
    songindex=0
  }
  else{
  songindex +=1;
  }
  audioElement.src=`${songindex+1}.mp3`;
  mastersongname.innerText=songs[songindex].songName;
audioElement.currentTime=0;
audioElement.play();
 masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');
})
document.getElementById(`previous`).addEventListener('click',()=>{
  if(songindex<=0){
    songindex=0
  }
  else{
  songindex -=1;
  }
  audioElement.src=`${songindex+1}.mp3`;
  mastersongname.innerText=songs[songindex].songName;
audioElement.currentTime=0;
audioElement.play();
 masterplay.classList.remove('fa-play-circle');
    masterplay.classList.add('fa-pause-circle');
})