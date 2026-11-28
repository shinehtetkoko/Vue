const BuyProductList = {

    props: {
        items: Array
    },

    template: 
    /*html*/
    `<div>
        <h2>Shopping Cart</h2>
        <div v-if="items.length === 0">
            Cart Empty
        </div>
        <div
            v-for="item in items"
            :key="item.name"
            style="border:1px solid gray;padding:10px;margin-bottom:10px">
            <img
                :src="item.image"
                :alt="item.name"
                width="80">
            <h4>{{ item.name }}</h4>
            <p>Quantity : {{ item.quantity }}</p>
        </div>
    </div>
    `
}