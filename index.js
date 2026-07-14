let brushSize = '5px'
const choseBrush = (size) => {
    if (size === 'small') {
        brushSize = '5px'
    }
    else if (size === 'medium') {
        brushSize = '10px'
    }
    else if (size === 'big') {
        brushSize = '15px'
    }
}

// brushes.forEach(brush => {
//     brush.addEventListener('click', (event) => {
//         if (event.currentTarget.id === 'small-brush') {
//             brushSize = '5px'
//         }
//         else if (event.currentTarget.id === 'medium-brush') {
//             brushSize = '10px'
//         }
//         else if (event.currentTarget.id === 'big-brush') {
//             brushSize = '15px'
//         }
//     })
// })

let colors = document.querySelectorAll('.color')

let paintColor = 'rgb(0, 0, 0)'
for (let color of colors) {
    color.addEventListener('click', (event) => {
        let eventColor = getComputedStyle(event.currentTarget);
        paintColor = eventColor.backgroundColor
        paintColor//действие в будущем, при нажатии  иполучается повторится 
    })
}
console.log(paintColor)//действие в настоящем
console.log(brushSize)

let drawing = false;
let eraserActive = false;
console.log(eraserActive)
let eraser = document.querySelector('#eraser')
eraser.addEventListener('click', () => {
    eraserActive = !eraserActive
    console.log(eraserActive)
    if (eraserActive) {
        eraser.style.backgroundColor = 'green'
    }
    else {
        eraser.style.backgroundColor = 'rgb(239, 173, 252)'
    }
})

let canvas = document.querySelector('.container__content-canvas')
canvas.addEventListener('mousedown', () => {
    drawing = true
})
canvas.addEventListener('mouseup', () => {
    drawing = false
})
canvas.addEventListener('mousemove', (event) => {
    let rect = canvas.getBoundingClientRect();//точные координаты самого холста относительно окна браузера
    // event.clientX - это позиция мыши от левого края окна браузере
    // rect.left - это позиция холста от левого края кна браузера
    let leftX = event.clientX - rect.left; // Вычитая одно из другого, получается расположение мыши относ канваса
    let topY = event.clientY - rect.top;
    if (drawing) {
        let paint = document.createElement('div')
        paint.className = 'paint'
        paint.style.top = topY + 'px'
        paint.style.left = leftX + 'px'
        paint.style.width = brushSize
        paint.style.height = brushSize
        if (eraserActive) {
            let canvasBackgroundNow = getComputedStyle(canvas).backgroundColor
            paint.style.backgroundColor = canvasBackgroundNow;
        }
        else {
            paint.style.backgroundColor = paintColor;
        }
        canvas.appendChild(paint)
    }
})

// другой способ
// let canvas = document.querySelector('.container__content-canvas');
// canvas.addEventListener('mousemove', (event) => {
//     if (event.buttons === 1) { // 1 означает, что прямо сейчас зажата левая кнопка мыши

//         let startX = event.offsetX;
//         let startY = event.offsetY;

//         let paint = documexnt.createElement('div');
//         paint.className = 'paint';
//         canvas.appendChild(paint);

//         paint.style.top = startY + 'px';
//         paint.style.left = startX + 'px';
//         paint.style.width = brushSize;
//         paint.style.height = brushSize;
//         paint.style.backgroundColor = paintColor;
//     }
// });
// let rect = canvas.getBoundingClientRect();
// console.log(rect);

let bucket = document.querySelector('#bucket')
bucket.addEventListener('click', () => {
    canvas.style.backgroundColor = paintColor
})
let eraseAll = document.querySelector('#erase__all')
eraseAll.addEventListener('click', () => {
    let canvasBackgroundNow = getComputedStyle(canvas).backgroundColor
    canvas.style.backgroundColor = canvasBackgroundNow
    canvas.innerHTML = ''
})

