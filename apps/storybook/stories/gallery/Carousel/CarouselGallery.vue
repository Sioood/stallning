<script setup lang="ts">
// oxlint-disable no-console
import {
  useCarousel,
  type CarouselDragStatusDetails,
  type CarouselPageChangeDetails,
} from '@ark-ui/vue/carousel'

interface SlidePalette {
  accent: string
  bottom: string
  label: string
  top: string
}

function slideBackground({ accent, bottom, label, top }: SlidePalette) {
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480" viewBox="0 0 800 480">',
    `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>`,
    '<rect width="800" height="480" fill="url(#sky)"/>',
    `<circle cx="610" cy="130" r="56" fill="${accent}"/>`,
    `<path d="M0 372 L150 262 L296 338 L470 196 L640 326 L800 246 L800 480 L0 480 Z" fill="${bottom}" opacity="0.72"/>`,
    `<path d="M0 420 L190 342 L340 394 L540 300 L720 378 L800 346 L800 480 L0 480 Z" fill="${top}" opacity="0.35"/>`,
    `<text x="40" y="64" font-family="system-ui, sans-serif" font-size="26" fill="${accent}">${label}</text>`,
    '</svg>',
  ].join('')

  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const images = [
  {
    alt: 'Dawn valley landscape',
    src: slideBackground({ accent: '#ffe4b8', bottom: '#3c5a4a', label: 'Dawn', top: '#f6c48b' }),
  },
  {
    alt: 'City skyline at dusk',
    src: slideBackground({ accent: '#f2d28a', bottom: '#283653', label: 'City', top: '#9fb8d8' }),
  },
  {
    alt: 'Mountain ridge landscape',
    src: slideBackground({
      accent: '#f0f4f8',
      bottom: '#2f4a58',
      label: 'Ridge',
      top: '#b8d4e6',
    }),
  },
  {
    alt: 'Ocean sunset landscape',
    src: slideBackground({
      accent: '#ffe0b0',
      bottom: '#4a3148',
      label: 'Sunset',
      top: '#f2a88c',
    }),
  },
  {
    alt: 'Forest path landscape',
    src: slideBackground({
      accent: '#e8f0c8',
      bottom: '#24402f',
      label: 'Forest',
      top: '#c6dcc4',
    }),
  },
]

const thumbnailImages = images.slice(0, 4)

const currentPage = ref(0)
const dynamicSlides = ref(['Slide A', 'Slide B', 'Slide C'])

const externalCarousel = useCarousel({
  allowMouseDrag: true,
  slideCount: images.length,
})

const intents = ['neutral', 'primary', 'secondary', 'accent'] as const
const sizes = ['sm', 'md', 'lg'] as const

function addSlide() {
  dynamicSlides.value = [
    ...dynamicSlides.value,
    `Slide ${String.fromCharCode(65 + dynamicSlides.value.length)}`,
  ]
}

function removeSlide() {
  if (dynamicSlides.value.length <= 1) return
  dynamicSlides.value = dynamicSlides.value.slice(0, -1)
}
</script>

<template>
  <div class="mx-auto flex min-w-0 max-w-5xl flex-col gap-6 p-4 sm:gap-8 sm:p-6">
    <!-- Basic assembled -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <div class="flex flex-col gap-1">
        <h2 class="text-xl font-bold">Basic (assembled)</h2>
        <p class="text-sm text-neutral-text-subtle">
          Draggable by default. Prev/next overlay appears on hover over the slide area.
        </p>
      </div>
      <UICarousel
        :items="images"
        @page-change="(d: CarouselPageChangeDetails) => console.log('pageChange', d)"
        @drag-status-change="(d: CarouselDragStatusDetails) => console.log('dragStatusChange', d)"
      />
    </UICardBase>

    <!-- Thumbnail indicators -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">Thumbnail indicators</h2>
      <p class="text-sm text-neutral-text-subtle">
        Set <code>indicator-variant="thumbnail"</code> — thumbnails render from item
        <code>src</code>.
      </p>
      <UICarousel :items="thumbnailImages" indicator-variant="thumbnail" intent="accent" />
    </UICardBase>

    <!-- Controlled -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">Controlled (v-model:page)</h2>
      <div class="flex flex-wrap gap-2">
        <UIButton
          v-for="index in images.length"
          :key="index"
          size="sm"
          variant="subtle"
          @click="currentPage = index - 1"
        >
          Page {{ index }}
        </UIButton>
      </div>
      <p class="font-mono text-xs text-neutral-text-subtle">Current page: {{ currentPage }}</p>
      <UICarousel v-model:page="currentPage" :items="images" intent="secondary" />
    </UICardBase>

    <!-- Autoplay -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">Autoplay + loop</h2>
      <UICarousel
        :items="images.slice(0, 3)"
        :autoplay="{ delay: 3000 }"
        loop
        pause-on-hover
        show-progress
      />
    </UICardBase>

    <!-- Slides per page -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">Slides per page + spacing</h2>
      <UICarousel
        :items="['One', 'Two', 'Three', 'Four', 'Five', 'Six']"
        :slides-per-page="2"
        spacing="16px"
        :padding="'10%'"
      />
    </UICardBase>

    <!-- Vertical -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">Vertical</h2>
      <UICarousel
        :items="['Top', 'Middle', 'Bottom']"
        orientation="vertical"
        class="max-w-xs"
        :ui="{ root: 'h-64' }"
      />
    </UICardBase>

    <!-- Sizes -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">Sizes</h2>
      <div v-for="size in sizes" :key="size" class="flex flex-col gap-2">
        <p class="text-sm font-medium text-neutral-text-subtle capitalize">{{ size }}</p>
        <UICarousel :items="images.slice(0, 3)" :size />
      </div>
    </UICardBase>

    <!-- Intents -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">Intents</h2>
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div v-for="intent in intents" :key="intent" class="flex flex-col gap-2">
          <p class="text-sm font-medium text-neutral-text-subtle capitalize">{{ intent }}</p>
          <UICarousel :items="images.slice(0, 3)" :intent />
        </div>
      </div>
    </UICardBase>

    <!-- RootProvider -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">RootProvider mode</h2>
      <p class="text-sm text-neutral-text-subtle">
        Created via <code>useCarousel()</code> — imperative navigation from outside.
      </p>
      <div class="flex flex-wrap gap-2">
        <UIButton size="sm" variant="subtle" @click="externalCarousel.scrollTo(0)">
          First
        </UIButton>
        <UIButton size="sm" variant="subtle" @click="externalCarousel.scrollNext()">
          Next
        </UIButton>
        <UIButton size="sm" variant="subtle" @click="externalCarousel.scrollPrev()">
          Prev
        </UIButton>
        <UIButton size="sm" variant="subtle" @click="externalCarousel.scrollTo(images.length - 1)">
          Last
        </UIButton>
      </div>
      <p class="font-mono text-xs text-neutral-text-subtle">
        Page: {{ externalCarousel.page }} / {{ externalCarousel.pageSnapPoints.length }}
      </p>
      <UICarousel :value="externalCarousel" :items="images" />
    </UICardBase>

    <!-- Manual composition -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">Manual composition — pause on hover</h2>
      <UICarouselRoot :slide-count="images.length" :autoplay="{ delay: 4000 }" loop>
        <UICarouselContext v-slot="carousel">
          <div
            class="flex flex-col gap-4"
            @mouseenter="carousel.pause()"
            @mouseleave="carousel.play()"
          >
            <UICarouselControl>
              <UICarouselPrevTrigger />
              <UICarouselItemGroup>
                <UICarouselItem v-for="(image, index) in images" :key="index" :index="index">
                  <NuxtImg
                    :src="image.src"
                    :alt="image.alt"
                    class="h-48 w-full object-cover"
                    width="800"
                    height="480"
                  />
                </UICarouselItem>
              </UICarouselItemGroup>
              <UICarouselNextTrigger />
            </UICarouselControl>
            <div class="flex items-center justify-between">
              <UICarouselProgressText />
              <div class="flex gap-2">
                <UICarouselAutoplayIndicator />
                <UICarouselAutoplayTrigger />
              </div>
            </div>
            <UICarouselIndicatorGroup>
              <UICarouselIndicator
                v-for="(_, index) in carousel.pageSnapPoints"
                :key="index"
                :index="index"
              />
            </UICarouselIndicatorGroup>
          </div>
        </UICarouselContext>
      </UICarouselRoot>
    </UICardBase>

    <!-- Dynamic slides -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">Dynamic slides</h2>
      <div class="flex gap-2">
        <UIButton size="sm" variant="subtle" @click="addSlide">Add slide</UIButton>
        <UIButton size="sm" variant="subtle" @click="removeSlide">Remove slide</UIButton>
      </div>
      <UICarousel :items="dynamicSlides" loop />
    </UICardBase>

    <!-- Variable size -->
    <UICardBase variant="subtle" :ui="{ body: 'flex flex-col gap-4 p-4 text-neutral-text sm:p-5' }">
      <h2 class="text-xl font-bold">Variable slide sizes</h2>
      <UICarouselRoot :slide-count="4" auto-size spacing="12px">
        <UICarouselControl>
          <UICarouselPrevTrigger />
          <UICarouselItemGroup>
            <UICarouselItem :index="0" snap-align="start" :ui="{ root: 'w-48' }">
              <div
                class="flex h-32 items-center justify-center border border-neutral-border-subtle bg-neutral-fill-subtle disabled:pointer-events-none disabled:opacity-40"
              >
                Narrow
              </div>
            </UICarouselItem>
            <UICarouselItem :index="1" snap-align="center" :ui="{ root: 'w-72' }">
              <div
                class="flex h-32 items-center justify-center border border-primary-border-subtle bg-primary-fill-subtle disabled:pointer-events-none disabled:opacity-40"
              >
                Wide
              </div>
            </UICarouselItem>
            <UICarouselItem :index="2" snap-align="end" :ui="{ root: 'w-56' }">
              <div
                class="flex h-32 items-center justify-center border border-secondary-border-subtle bg-secondary-fill-subtle disabled:pointer-events-none disabled:opacity-40"
              >
                Medium
              </div>
            </UICarouselItem>
            <UICarouselItem :index="3" :ui="{ root: 'w-64' }">
              <div
                class="flex h-32 items-center justify-center border border-accent-border-subtle bg-accent-fill-subtle disabled:pointer-events-none disabled:opacity-40"
              >
                Default snap
              </div>
            </UICarouselItem>
          </UICarouselItemGroup>
          <UICarouselNextTrigger />
        </UICarouselControl>
        <UICarouselContext v-slot="api">
          <UICarouselIndicatorGroup>
            <UICarouselIndicator
              v-for="(_, index) in api.pageSnapPoints"
              :key="index"
              :index="index"
            />
          </UICarouselIndicatorGroup>
        </UICarouselContext>
      </UICarouselRoot>
    </UICardBase>
  </div>
</template>
