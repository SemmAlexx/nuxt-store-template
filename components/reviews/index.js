import {mapMutations, mapGetters} from 'vuex'
import review1 from 'assets/img/review/1.jpg'
import review2 from 'assets/img/review/2.jpg'
import review2_1 from 'assets/img/review/2.1.jpg'
import review2_2 from 'assets/img/review/2.2.jpg'

export default {
    name: "reviews",
    components: {},
    data() {
        return {
            mainSlide: {
                "centerMode": true,
                "centerPadding": "0px",
                "focusOnSelect": true,
                "infinite": true,
                "speed": 500,
                "slidesToShow": 3,
                "responsive": [{"breakpoint": 900, "settings": {"slidesToShow": 1, "centerMode": false}}],
                "slidesToScroll": 1,
                "arrows": false,
                "draggable": false
            },
            smallSlide: {

                "speed": 500,
                "focusOnSelect": true,
                "arrows": false,

                "infinite": true,
            },
            littleSliders: {
                "slidesToShow": 3,
                "focusOnSelect": true,
                "speed": 500,
                "infinite": true,
                "draggable": false,
                "arrows": false,
                "dots": true,
                "dotsClass": 'reviews__slider-dots'
            },
            reviews: [
                {
                    name: 'Sample gallery A',
                    review: 'Illustrative template image set. Not a verified customer review.',
                    images: [review1, review2, review1, review1, review1]
                },
                {
                    name: 'Sample gallery B',
                    review: 'Sample caption for the frontend carousel demonstration.',
                    images: [review1, review2_1, review1, review1, review1]
                },
                {
                    name: 'Sample gallery B',
                    review: 'Sample caption for the frontend carousel demonstration.',
                    images: [review1, review2_2, review1, review1, review1]
                },
                {
                    name: 'Sample gallery B',
                    review: 'Sample caption for the frontend carousel demonstration.',
                    images: [review1, review1, review1, review1, review1]
                }
            ]
        }
    },
    methods: {
        ...mapMutations({}),
        showNext() {
            this.$refs.reviewSlider.next()
        },
        showPrev() {
            this.$refs.reviewSlider.prev()
        },
    },
    watch: {},
    computed: {
        ...mapGetters({
            getTheme: 'main/getStyle',
        })
    },
}
