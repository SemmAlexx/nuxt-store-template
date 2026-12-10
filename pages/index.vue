<template>
  <div class="main-wrapper" :style="{
    background: `linear-gradient(to right, ${getTheme.bgStyle.from}, ${getTheme.bgStyle.to})`,
    color:getTheme.bgStyle.color,
 }">
    <p class="demo-banner">Frontend demonstration · sample content · no checkout</p>
    <main-header/>
    <div class="container">
      <section id="preview" class="preview-intro">
        <h1>Choose a finish. Preview the wallet.</h1>
        <p>Explore the original product variants and changing color themes in this interactive frontend prototype.</p>
      </section>
      <div class="product-wrapper">
        <div class="capers-div">
          <div class="circle-group">
            <div class="circle"
                 :class="{'showAnimationCircle1':showAnimation}"></div>
            <div class="circle"
                 :style="{
              background: `-webkit-linear-gradient(to right, ${getTheme.bgStyle.from}, ${getTheme.bgStyle.to})`,
              background: `linear-gradient(to right, ${getTheme.bgStyle.from}, ${getTheme.bgStyle.to})`}"
                 :class="{'showAnimationCircle2':showAnimation}"></div>
          </div>
        </div>
        <sidebar/>
        <product :item="getTheme"/>
      </div>
      <section id="gallery" class="gallery-section" aria-labelledby="gallery-title">
        <h2 id="gallery-title">Sample image gallery</h2>
        <p>These are illustrative slides from the template, not verified customer reviews.</p>
        <reviews/>
      </section>
    </div>
  </div>

</template>

<script>
import mainHeader from '@/components/main-header/index.vue'
import sidebar from '@/components/sidebar/index.vue'
import product from '@/components/product/index.vue'
import reviews from "@/components/reviews/index.vue"
import {mapGetters} from "vuex";


export default {
  components: {
    mainHeader,
    sidebar,
    product,
    reviews
  },
  data() {
    return {
      showAnimation: false,
    }
  },
  watch: {
    'getTheme': function () {
      this.showAnimation = true
      setTimeout(() => {
        this.showAnimation = false
      }, 1000)
    }
  },
  computed: {
    ...mapGetters({
      getTheme: 'main/getStyle',
    })
  },
}
</script>
<style>
.main-wrapper { min-height: 100vh; overflow-x: clip; }
.demo-banner { position: relative; z-index: 201; padding: 9px 20px; background: #17191d; color: white; text-align: center; font-size: 13px; }
.preview-intro { position: relative; z-index: 101; max-width: 900px; margin: 44px auto 0; }
.preview-intro h1 { margin: 0 0 10px; font-size: clamp(24px, 3vw, 40px); font-weight: 500; }
.preview-intro p, .gallery-section > p { opacity: .8; line-height: 1.5; }
.gallery-section { position: relative; z-index: 101; margin-top: 36px; text-align: center; }
.capers-div { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
.product-wrapper > .sidebar, .product-wrapper > .product { position: relative; z-index: 101; }
.header a { color: inherit; text-decoration: none; }
.header a:hover { text-decoration: underline; }
.sidebar li:focus-within { outline: 2px solid currentColor; outline-offset: 2px; }
h1 {
  position: relative;
  z-index: 1;
  font-size: 20px;
  max-width: 900px;
  font-weight: 400;
  margin: auto;
  margin-top: 50px;

}

.product-wrapper {
  display: flex;
  justify-content: space-between;
  margin-top: 44px;
}

.circle-group, .circle-group * {
  width: 250vh;
  height: 250vh;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: block;
}

.showAnimationCircle1 {
  animation: expandingcircle0 1s ease-in-out;
}

.showAnimationCircle2 {
  animation: expandingcircle1 1s ease-in-out;
}

.circle:nth-child(2) {
  z-index: 100;
  position: fixed;
  left: 50%;
  top: 50%;
  overflow: hidden;
  transform: translate(-50%, -50%);
  margin: auto;
  border-radius: 50%;
  /*opacity: 0;*/
}

@keyframes expandingcircle0 {
  0% {
    opacity: 1;
    margin: 0;
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }
  100% {
    opacity: 1;
    margin: auto;
    width: 10%;
    height: 10%;
    border-radius: 50%;
  }
}

.circle:nth-child(1) {
  z-index: 7;
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  overflow: hidden;
  opacity: 0;
}

@keyframes expandingcircle1 {
  0% {
    width: 10%;
    height: 10%;
    opacity: 1;
  }
  100% {
    opacity: 1;
    margin: auto;
    width: 200%;
    height: 200%;
    border-radius: 50%;
  }
}

@media (max-width: 900px) {
  .container { padding-left: 20px; padding-right: 20px; }
  .preview-intro { margin-top: 24px; }
  .product-wrapper { flex-direction: column; margin-top: 26px; gap: 24px; }
  .sidebar { max-width: none; }
  .sidebar__wrapper { display: block; }
  .sidebar__wrapper_nav { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .sidebar__wrapper_nav li + li { margin-top: 0; }
  .sidebar__wrapper_nav li { font-size: 14px; min-width: 0; }
  .sidebar__wrapper_nav .activeTab, .sidebar__wrapper_nav li:hover { transform: none; }
  .product__wrapper li { height: 450px; }
  .product__wrapper li p { font-size: clamp(42px, 13vw, 80px); line-height: 1.2; }
  .product__wrapper li img { width: min(270px, 90%); height: 390px; }
  .reviews__buttons { width: calc(100% - 12px); }
  .reviews__slider { max-width: 100%; }
  .reviews__slider .slick-center { transform: none; }
  .header-menu__item { gap: 14px; }
  .header-menu__item a { font-size: 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .showAnimationCircle1, .showAnimationCircle2 { animation: none !important; }
  .sidebar__wrapper_nav li, .product, .slick-center { transition: none !important; }
}
</style>
