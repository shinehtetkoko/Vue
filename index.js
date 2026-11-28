const { createApp } = Vue;
let productData = [
            {
                name: 'Vue',
                description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae dolores at, enim mollitia delectus qui explicabo nihil quidem in obcaecati.',
                image: 'https://mdbcdn.b-cdn.net/img/Marketing/products/vue/mdb-free.webp',
                originalImage:'https://mdbcdn.b-cdn.net/img/Marketing/products/vue/mdb-free.webp',
                url: 'https://vuejs.org/guide/quick-start',
                stock: 0,
                onSale: true,
                variants:[
                    {id:1,name:'Vue',image:'https://mdbcdn.b-cdn.net/img/Marketing/products/vue/mdb-free.webp'},
                    {id:2,name:'React',image:'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg'},
                    {id:2,name:'Angular',image:'https://angular.io/assets/images/logos/angular/angular.svg'},
                ]
            },
            {
                name: 'React',
                description: 'React is a JavaScript library for building user interfaces and reusable components.',
                image: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
                originalImage:'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
                url: 'https://react.dev/',
                stock: 10,
                onSale: false,
                variants:[
                    {id:1,name:'Vue',image:'https://mdbcdn.b-cdn.net/img/Marketing/products/vue/mdb-free.webp'},
                    {id:2,name:'React',image:'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg'},
                    {id:2,name:'Angular',image:'https://angular.io/assets/images/logos/angular/angular.svg'},
                ]
            },
            {
                name: 'Angular',
                description: 'Angular is a TypeScript-based web application framework developed by Google.',
                image: 'https://angular.io/assets/images/logos/angular/angular.svg',
                originalImage: 'https://angular.io/assets/images/logos/angular/angular.svg',
                url: 'https://angular.io/',
                stock: 5,
                onSale: true,
                variants:[
                    {id:1,name:'Vue',image:'https://mdbcdn.b-cdn.net/img/Marketing/products/vue/mdb-free.webp'},
                    {id:2,name:'React',image:'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg'},
                    {id:2,name:'Angular',image:'https://angular.io/assets/images/logos/angular/angular.svg'},
                ]
            }
        ];

const app = createApp({
    data() {
        return {
            products: productData,
            buyProductList :[]
        }
    },
    computed: {
        stockStatus() {
            return this.products.map(product => {
                const stock = product.stock;
                switch (true) {
                    case stock > 20:
                        return `In Stock: ${stock}`;
                    case stock > 0:
                        return `Almost In Stock: ${stock}`;
                    default:
                        return `Out of Stock: ${stock}`;
                }
            });
        }
    },
    methods: {
        addToCart(product) {
            const existingProduct = this.buyProductList.find(item => item.name === product.name);
            
            if (existingProduct) {
                existingProduct.quantity++;
            }
            else {
                this.buyProductList.push({
                    name: product.name,
                    image: product.image,
                    quantity: 1
                });
            }
        },
        removeFromCart(product) {
            const existingProduct = this.buyProductList.find(item => item.name === product.name);
            if (!existingProduct) {
                return;
            }

            existingProduct.quantity--;
            if (existingProduct.quantity <= 0) {
                const index = this.buyProductList.findIndex(item => item.name === product.name);
                if (index !== -1) {
                    this.buyProductList.splice(index, 1);
                }
            }
        }
    }
});

app.component('product-display', ProductDisplay);
app.component('buy-product-list', BuyProductList);

app.mount('#app');