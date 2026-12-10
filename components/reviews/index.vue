<template>
  <div class="reviews">
    <div class="container">
      <vue-slick-carousel v-bind="mainSlide" class="reviews__slider" ref="reviewSlider">
        <div class="reviews__slider-slide" v-for="(item) in reviews" :style="{
    background: `-webkit-linear-gradient(to right, ${getTheme.bgStyle.from==='#d8d8d9'?'#232526':'#d8d8d9'}, ${getTheme.bgStyle.to==='#ffffff'?'#414345':'#ffffff'})`,
    background: `linear-gradient(to right, ${getTheme.bgStyle.from==='#d8d8d9'?'#232526':'#d8d8d9'}, ${getTheme.bgStyle.to==='#ffffff'?'#414345':'#ffffff'})`,
    color:getTheme.bgStyle.color,
 }">

          <h2 :style="{ color:getTheme.bgStyle.color==='white'?'black':'white'}">{{ item.name }}</h2>
          <vue-slick-carousel v-bind="smallSlide" :asNavFor="$refs.c2" ref="c1">
            <div v-for="(el) in item.images" aria-current="true">
              <img :src="el" :alt="item.name">
            </div>

          </vue-slick-carousel>
          <vue-slick-carousel
              v-bind="littleSliders" class="reviews__slider_little" ref="c2" :asNavFor="$refs.c1">
            <div v-for="(el,index) in item.images" class="reviews__slider_little-slide"
                 aria-current="true">
              <img class="reviews__slider_little-slide-img" :src="el" :alt="item.name">
            </div>
          </vue-slick-carousel>
          <h3 :style="{ color:getTheme.bgStyle.color==='white'?'black':'white'}">{{ item.review }}</h3>
        </div>
      </vue-slick-carousel>
      <div class="reviews__buttons">
        <button type="button" aria-label="Previous sample slide" @click="showPrev" :style="{
    background: `-webkit-linear-gradient(to right, ${getTheme.bgStyle.from==='#d8d8d9'?'#d8d8d9':'#232526'}, ${getTheme.bgStyle.to==='#ffffff'?'#ffffff':'#414345'})`,
    background: `linear-gradient(to right, ${getTheme.bgStyle.from==='#d8d8d9'?'#d8d8d9':'#232526'}, ${getTheme.bgStyle.to==='#ffffff'?'#ffffff':'#414345'})`
      }">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" :stroke="getTheme.bgStyle.color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button type="button" aria-label="Next sample slide" @click="showNext"
                :style="{
    background: `-webkit-linear-gradient(to right, ${getTheme.bgStyle.from==='#d8d8d9'?'#d8d8d9':'#232526'}, ${getTheme.bgStyle.to==='#ffffff'?'#ffffff':'#414345'})`,
    background: `linear-gradient(to right, ${getTheme.bgStyle.from==='#d8d8d9'?'#d8d8d9':'#232526'}, ${getTheme.bgStyle.to==='#ffffff'?'#ffffff':'#414345'})`}"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" :stroke="getTheme.bgStyle.color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
  </div>
</template>
<style lang="scss" src="./index.scss"></style>
<script src="./index.js"></script>
