const { createApp } = Vue;
let productData = [
            {
                name: 'Vue',
                description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae dolores at, enim mollitia delectus qui explicabo nihil quidem in obcaecati.',
                image: 'https://mdbcdn.b-cdn.net/img/Marketing/products/vue/mdb-free.webp',
                url: 'https://vuejs.org/guide/quick-start',
                stock: 0,
                onSale: true
            },
            {
                name: 'React',
                description: 'React is a JavaScript library for building user interfaces and reusable components.',
                image: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
                url: 'https://react.dev/',
                stock: 10,
                onSale: false
            },
            {
                name: 'Angular',
                description: 'Angular is a TypeScript-based web application framework developed by Google.',
                image: 'https://angular.io/assets/images/logos/angular/angular.svg',
                url: 'https://angular.io/',
                stock: 5,
                onSale: true
            }
        ];

createApp({
    data() {
        return {
                products: productData
            }
        },
}).mount('#app');