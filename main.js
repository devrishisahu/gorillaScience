let sliderContainer = document.querySelector('.sliderContainer')

let swipeLeftBtn = document.getElementById('swipeRight')
let swipeRightBtn = document.getElementById('swipeLeft')

let buttonOne = swipeLeftBtn
let buttonTwo = swipeRightBtn

const leftSwiper = () => {
    buttonOne.style.backgroundColor = '#21BF1F'
    buttonOne.style.color = '#FFF600'
    sliderContainer.style.transform = 'translate(-400px, 0)';

    setTimeout(() => {
        buttonOne.style.backgroundColor = '#FFF600'
        buttonOne.style.color = 'black'
    }, 500)

}

const rightSwiper = () => {

    buttonTwo.style.backgroundColor = '#21BF1F'
    buttonTwo.style.color = '#FFF600'
    sliderContainer.style.transform = 'translate(0, 0)';


    setTimeout(() => {
        buttonTwo.style.backgroundColor = '#FFF600'
        buttonTwo.style.color = 'black'
    }, 500)
}

buttonOne.addEventListener("click", leftSwiper)
buttonTwo.addEventListener("click", rightSwiper)

