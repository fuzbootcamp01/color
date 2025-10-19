const inp = document.querySelectorAll(".colors input")
const bg = document.querySelector(".gradient_box")
const select = document.querySelector(".select_box select")
const body = document.body
const txt = document.querySelector("textarea")
const btn = document.querySelector(".btns button")

function generatorGradient() {
    const gradient = `linear-gradient(${select.value}, ${inp[0].value}, ${inp[1].value})`

    bg.style.background = gradient
    body.style.background = gradient
    txt.value = `background: ${gradient}`
}

inp.forEach((el) => {
    el.addEventListener('input', generatorGradient)
})

select.addEventListener('change', generatorGradient)

function copyColor() {
    navigator.clipboard.writeText(txt.value)
    btn.innerText = 'Code Copied! '

    setTimeout(() => (btn.innerText = "Copy code" ),2000 )
}