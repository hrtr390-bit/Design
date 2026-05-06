let saturate = document.getElementById('saturate');
let brightness = document.getElementById('brightness');
let contrast = document.getElementById('contrast');
let sepia = document.getElementById('sepia');
let grayScale = document.getElementById('grayscale');
let blur = document.getElementById('blur');
let hueRotate = document.getElementById('hue-rotate');
let download = document.getElementById('download');
let reset = document.getElementById('reset');
let upload = document.getElementById('upload');
let imgs = document.getElementById('imgs');
let img = document.getElementById('img');
let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

function Reset(){
    img.style.filter = 'none'
    saturate.value ='100';
    brightness.value ='100';
    contrast.value ='100';
    sepia.value ='0';
    grayScale.value ='0';
    blur.value ='0';
    hueRotate.value ='0';
}


window.onload = function(){
    imgs.style.display = 'none';
    download.style.display = 'none';
    reset.style.display = 'none';
}
function Upload(){
    imgs.style.display = 'block';
    reset.style.display = 'block';
    download.style.display = 'block';
    let file = new FileReader();
    file.readAsDataURL(upload.files[0]);
    file.onload = function() {
        img.src = file.result;
    } 
    img.onload = function(){
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img,0,0,canvas.width,canvas.height);
        img.style.display = 'none';
    }
}
function change(){
    let changs = document.querySelectorAll('.inp input');
    changs.forEach(filter=> {
    filter.addEventListener('input',function(){
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.filter=`
        saturate(${saturate.value}%)
        brightness(${brightness.value}%)
        contrast(${contrast.value}%)
        sepia(${sepia.value}%)
        grayscale(${grayScale.value})
        blur(${blur.value}px)
        hue-rotate(${hueRotate.value}deg)
        `
        ctx.drawImage(img,0,0,canvas.width,canvas.height);
    })
});
}
download.onclick = function(){
    download.href =  canvas.toDataURL()
}
change()
