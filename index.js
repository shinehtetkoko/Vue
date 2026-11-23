const { createApp } = Vue;

createApp({
    data(){
        return{
            product:'Vue',
            description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae dolores at, enim mollitia delectus qui explicabo nihil quidem in obcaecati, reiciendis perspiciatis beatae ipsa ea, modi animi itaque quam placeat.',
            image : 'https://mdbcdn.b-cdn.net/img/Marketing/products/vue/mdb-free.webp',
            url : 'https://vuejs.org/guide/quick-start',
        }
    },
}).mount('#app');