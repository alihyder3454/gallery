
var gallerArray = [
"https://images.unsplash.com/photo-1526779259212-939e64788e3c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
"https://plus.unsplash.com/premium_photo-1683910767532-3a25b821f7ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zwhySGCEBxRRFYIcQgvOLOpRGqrT3d7Qng&s",
"https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp",
"https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=",

]

// 6,
// 0 to 5=>6

var currentIndex = 0; // ka is time image show

// // get all Ids
var imgShow = document.getElementById("imgShow");
var nextButton = document.getElementById("next");
var preButton = document.getElementById("pre");

function nextBtn() {
  currentIndex = currentIndex + 1;
  imgShow.src = gallerArray[currentIndex];
  if (currentIndex == gallerArray.length - 1) {
    nextButton.style.display = "none";
  }
  if (currentIndex > 0) {
    preButton.style.display = "inline";
  }
}

function preBtn() {
  currentIndex = currentIndex - 1;
  imgShow.src = gallerArray[currentIndex];
  if (currentIndex < gallerArray.length - 1) {
    nextButton.style.display = "inline";
  }
  if (currentIndex == 0) {
    preButton.style.display = "none";
  }
}