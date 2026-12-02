//ThreeJS functions
import * as THREE from "https://esm.sh/three@0.180.0";

const viewport = document.getElementsByClassName("viewport")[0];

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(30, viewport.clientWidth / viewport.clientHeight);
camera.position.set(0, 1, 5);
camera.lookAt(0,0,0)

const light = new THREE.AmbientLight( 0x404040, 5);
const directionalLight = new THREE.DirectionalLight( 0xffffff, 3);
directionalLight.position.set(0, 5, 5);

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
const mesh = new THREE.Mesh( geometry, material );

scene.add(mesh, camera, light, directionalLight);

const renderer = new THREE.WebGLRenderer({ 
    alpha: true 
});

renderer.setSize(viewport.clientWidth, viewport.clientHeight);
viewport.appendChild(renderer.domElement);

//Functions
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();

const data = window.musicData;

console.log(data);

let currentCycle = 0;
let songPaused = true;
const myAudio = document.getElementById("myAudio"); 
const soundButton = document.getElementById("soundButton");

const songTitle = document.getElementById("songName");
const composerName = document.getElementById("composerName");

myAudio.src = data[currentCycle].soundSource;
songTitle.innerHTML = data[currentCycle].name;
composerName.innerHTML = data[currentCycle].composer;

myAudio.onended = function() {
  FinishedSong()
};

soundButton.addEventListener('click', () =>{
  if(songPaused){
    myAudio.play(); 
    songPaused = false;
    soundButton.innerHTML = "pause";
  }else{
    myAudio.pause(); 
    songPaused = true;
    soundButton.innerHTML = "play";
  }
});

document.getElementById("prevSong").addEventListener('click', () =>{ 
  CorrectPlaylistOrder(-1)
});
document.getElementById("nextSong").addEventListener('click', () =>{
  CorrectPlaylistOrder(1)
});

function CorrectPlaylistOrder(nextSong){
  soundButton.innerHTML = "play";
  songPaused = true;
  currentCycle = currentCycle + nextSong;

  if(currentCycle > (data.length - 1)){
    currentCycle = 0;
  }else if(currentCycle < 0){
    currentCycle = data.length - 1;
  }

  //Updates the info of the audio
  myAudio.src = data[currentCycle].soundSource;
  songTitle.innerHTML = data[currentCycle].name;
  composerName.innerHTML = data[currentCycle].composer;
}

function FinishedSong(){
  myAudio.pause(); 
  songPaused = true;
  soundButton.innerHTML = "play again";
}

