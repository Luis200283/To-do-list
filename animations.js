const dashboard = document.getElementById('sidebar-active')
const sidebar = document.getElementById('sidebar')
let active = true

dashboard.addEventListener('click', () => {
    if (!active) {
        sidebar.style.left = '-250px'
        sidebar.style.position = 'absolute'
        active = true

    } else {
        sidebar.style.left = '0px'
        sidebar.style.position = 'unset'
        active = false
    }
})