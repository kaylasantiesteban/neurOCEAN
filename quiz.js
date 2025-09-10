var button = $(".sub-btn");
var result = $('.result');

button.on("click", accessRadios) 

function accessRadios(event) {
  event.preventDefault();
  // using jQuery, return the value of selected element
  // (considers all of the option choices at the same time)
  // console.log($("input:checked").val())

var selected = $('.correct:checked');
console.log(selected.length);
if (selected.length < 3) {
	result.text(`You got ${selected.length} answer(s) correct! Your environment is not accommodated to fit the neurodivergent community. It seems as if your environment could improve on adapting to neurodiverse needs. Check out our resources tab to learn more!`);
  console.log('less than 3');
} else if (selected.length < 7) {
  console.log('between 4 and 7');
  result.text(`You got ${selected.length} answer(s) correct! You could improve on making your environment more neurodivergent friendly. It seems as if your environment is slightly accommodated to neurodiverse needs. However, some more improvements would build upon creating a safer and more welcoming environment for neurodivergent people!`);
} else {
  result.text(`You got ${selected.length} answer(s) correct! Your environment is suited for neurodivergent people! It seems as if your environment has integrated a variety of adjustments for the neurodivergent community.`);
}
}