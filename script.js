document.getElementById("imageUpload").addEventListener("change", function(event){

let file = event.target.files[0];

if(file){
let reader = new FileReader();

reader.onload = function(e){
document.getElementById("preview").src = e.target.result;
}

reader.readAsDataURL(file);
}

});

function detectGarbage(){

let file = document.getElementById("imageUpload").files[0];

if(!file){
alert("Please upload an image");
return;
}

document.getElementById("output").innerHTML =
"Processing image using YOLOv8 model...";
}