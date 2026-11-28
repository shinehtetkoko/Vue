const ProductDisplay = {
    props: {
        product: Object,
        index: Number,
        stockStatus: String
    },

    emits: ['add-cart', 'remove-cart'],

    methods: {
        updateImage(variantImage) {
            this.product.image = variantImage;
        },

        resetImage() {
            this.product.image = this.product.originalImage;
        },

        increment() {
            this.product.stock++;
            this.$emit('add-cart', this.product);
        },

        decrement() {
            this.product.stock =
                this.product.stock < 1
                    ? 0
                    : this.product.stock - 1;

            this.$emit('remove-cart', this.product);
        }
    },

    template:
    /*html*/
    `<div class="product-container">
        <div class="product-image">
            <img :src="product.image">
        </div>
        <div class="product-info">
            <h1>{{ product.name }}</h1>
            <p>{{ product.description }}</p>
            <p>{{ stockStatus }}</p>
            <p v-if="product.onSale">On Sale</p>
            <p>
                <span
                    v-for="variant in product.variants"
                    :key="variant.id"
                    @mouseover="updateImage(variant.image)"
                    @mouseout="resetImage()">
                    {{ variant.name }}
                </span>
            </p>
            <a :href="product.url" target="_blank">
                More
            </a>
        </div>

        <div>
            <button
                class="product-button"
                @click="increment">
                Increase
            </button>
            <button
                class="product-button"
                @click="decrement">
                Decrease
            </button>
        </div>
    </div>
    `
}