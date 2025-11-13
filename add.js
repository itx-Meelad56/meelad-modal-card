
let openModal = document.getElementById('openModal')
let myModal = document.getElementById('myModal')
let closeModal = document.querySelector('span')

openModal.addEventListener('click', () => {
    myModal.style.top = '0'
})

closeModal.addEventListener('click', () => {
    myModal.style.top = '-800px'
})