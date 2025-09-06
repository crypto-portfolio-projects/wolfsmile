gsap.timeline({
    scrollTrigger: {
        trigger: '.section-1',
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: 1,
    }
})
.fromTo('.section-1 .items .item', { y: 100, opacity: 0 }, { y: 0, opacity: 1, stagger: .3, duration: .7 })

gsap.timeline({
    scrollTrigger: {
        trigger: '.section-2',
        start: 'top 80%',
        end: 'bottom 80%',
        scrub: 2,
    }
})
.fromTo('.section-2 *', { y: 100, opacity: 0 }, { y: 0, opacity: 1, stagger: .3, duration: .7 })

gsap.timeline({
    scrollTrigger: {
        trigger: '.section-3',
        start: 'top 80%',
        end: 'bottom 80%',
        scrub: 2,
    }
})
.fromTo('.section-3 *', { x: 100, opacity: 0 }, { x: 0, opacity: 1, stagger: .3, duration: .7 })

gsap.timeline({
    scrollTrigger: {
        trigger: '.section-4',
        start: 'top 80%',
        end: 'bottom 90%',
        scrub: 2,
    }
})
.fromTo('.section-4 .right h1', { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: .7 })
.fromTo('.section-4 .right span', { x: 100, opacity: 0 }, { x: 0, opacity: 1, stagger: .3, duration: .7 })
.fromTo('.section-4 .right p', { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: .7 })


gsap.timeline({
    scrollTrigger: {
        trigger: '.section-6 .content .item',
        start: 'top 90%',
        end: 'bottom bottom',
        scrub: 2,
    }
})
.fromTo('.section-6 .content .item', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: .7 })


gsap.timeline({
    scrollTrigger: {
        trigger: '.section-7 .imgs_container',
        start: 'top 90%',
        end: 'bottom bottom',
        scrub: 2,
    }
})
.fromTo('.section-7 .imgs_container', { opacity: 0 }, { opacity: 1, duration: .7 })


gsap.timeline({
    scrollTrigger: {
        trigger: '.section-8',
        start: 'top 90%',
        end: 'bottom bottom',
        scrub: 2,
    }
})
.fromTo('.section-8 .left *', { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: .7 })
.fromTo('.section-8 .right', { scale: .7, opacity: 0 }, { scale: 1, opacity: 1, duration: .7 })