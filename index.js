import menuArray from './data.js'
const order = document.getElementById('order')
const info = document.getElementById('info')
const totalPrice = document.getElementById('total-price')
const completeBtn = document.getElementById('complete-btn')
const afterOrder = document.getElementById('afterorder')
const message = document.getElementById('message')
const orderArray = []
function render(properties = menuArray){
  return properties.map(function (renderMenu){
    const {name, ingredients, price, id, emoji} = renderMenu
    return  `
            <div class="menu-item">
                <div class="food-image">${emoji}</div>

                <div class="food-info">
                    <h2>${name}</h2>
                    <p>${ingredients}</p>
                    <span>$${price}</span>
                </div>

                <button class="add-btn" data-item-id="${id}">+</button>
            </div>
    `
  }).join('')
}




document.getElementById('menu').innerHTML =  render()
const addBtns = document.querySelectorAll('.add-btn')


function total() {
  const totalP = orderArray.reduce((total, price) => total + price.price , 0)
  return totalPrice.textContent = `$${totalP}`
}

total()

addBtns.forEach(function(btn) {
    btn.addEventListener('click', function(e){
      const itemId = Number(e.target.dataset.itemId)
      order.style.visibility = 'visible'
      const targetItem = menuArray.find(function(item){
        return itemId === Number(item.id)
      })
      orderArray.push(targetItem)
      total()
      const {name, price} = targetItem
      document.getElementById('order-items').innerHTML += `
                    <div class="order-item" id="order-item">
                      <div class="item-left">
                          <p class="item-name" id="item-name">${name}</p>
                          <button class="remove-btn" id="remove-btn"></button>
                      </div>
                      <p class="item-price" id="item-price">$${price}</p>
                    </div>
      `
    })
})

completeBtn.addEventListener('click', function(){
  afterOrder.style.display = 'inline'
})

info.addEventListener('submit', function(e){
  afterOrder.style.display = 'none'
  e.preventDefault()
  message.style.display = 'inline'
  order.innerHTML = ''
})


