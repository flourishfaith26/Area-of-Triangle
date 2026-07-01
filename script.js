const baseInput = document.getElementById('baseValue');
const heightInput = document.getElementById('heightValue');
const calcBtnButton = document.getElementById('calcBtn');

const triangleAreaDisplay = document.getElementById('triangleArea')

const calcArea = () =>{
    let base = Number(baseInput.value)
    let height = Number(heightInput.value)
    let answer = (height * base) / 2
    console.log("Calculated Area", answer);

    triangleAreaDisplay.innerHTML = answer;

}
// calcBtnButton.addEventListener('click', calcArea)