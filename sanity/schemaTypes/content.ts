import { defineType, defineField } from 'sanity'
import { bi } from './helpers'

const slug = (source = 'title_en') =>
  defineField({ name: 'slug', title: 'লিংক (slug, ইংরেজিতে)', type: 'slug', options: { source, maxLength: 80 }, validation: (r) => r.required() })

export const venture = defineType({
  name: 'venture', title: 'উদ্যোগ / Ventures', type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', title: 'নাম', validation: (r) => r.required() }),
    slug('name'),
    ...bi('tagline', 'এক লাইনের পরিচয়'),
    ...bi('summary', 'ছোট বিবরণ', 'text'),
    ...bi('body', 'বিস্তারিত গল্প', 'body'),
    defineField({ name: 'role', type: 'string', title: 'আমার ভূমিকা (যেমন Founder)' }),
    defineField({ name: 'since', type: 'string', title: 'শুরুর সাল' }),
    defineField({ name: 'url', type: 'url', title: 'ওয়েবসাইট' }),
    defineField({ name: 'logo', type: 'image', title: 'লোগো' }),
    defineField({ name: 'cover', type: 'image', title: 'কভার ছবি', options: { hotspot: true } }),
    defineField({ name: 'order', type: 'number', title: 'ক্রম (১, ২, ৩...)' }),
  ],
  orderings: [{ title: 'ক্রম', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'tagline_bn', media: 'logo' } },
})

export const milestone = defineType({
  name: 'milestone', title: 'পথচলা / Journey', type: 'document',
  fields: [
    defineField({ name: 'year', type: 'string', title: 'সাল', validation: (r) => r.required() }),
    ...bi('title', 'শিরোনাম', 'string', { required: true }),
    ...bi('text', 'বিবরণ', 'text'),
    defineField({ name: 'kind', type: 'string', title: 'ধরন', options: { list: [{ title: 'সাফল্য', value: 'win' }, { title: 'ব্যর্থতা / শিক্ষা', value: 'lesson' }, { title: 'জীবন', value: 'life' }], layout: 'radio' }, initialValue: 'win' }),
  ],
  orderings: [{ title: 'সাল', name: 'year', by: [{ field: 'year', direction: 'asc' }] }],
  preview: { select: { title: 'title_bn', subtitle: 'year' } },
})

export const post = defineType({
  name: 'post', title: 'লেখা / Writing', type: 'document',
  fields: [
    ...bi('title', 'শিরোনাম', 'string', { required: true }),
    slug(),
    defineField({ name: 'date', type: 'date', title: 'তারিখ', initialValue: () => new Date().toISOString().slice(0, 10) }),
    defineField({ name: 'category', type: 'string', title: 'ক্যাটাগরি', options: { list: [{ title: 'জীবনের গল্প', value: 'life' }, { title: 'ভাবনা', value: 'thoughts' }, { title: 'কাজ ও ব্যবসা', value: 'work' }, { title: 'তারপর', value: 'tarpor' }] } }),
    defineField({ name: 'cover', type: 'image', title: 'কভার ছবি', options: { hotspot: true } }),
    ...bi('excerpt', 'ছোট সারাংশ', 'text'),
    ...bi('body', 'লেখা', 'body'),
  ],
  orderings: [{ title: 'তারিখ', name: 'date', by: [{ field: 'date', direction: 'desc' }] }],
  preview: { select: { title: 'title_bn', subtitle: 'date', media: 'cover' } },
})

export const mediaItem = defineType({
  name: 'mediaItem', title: 'মিডিয়া / Media', type: 'document',
  fields: [
    ...bi('title', 'শিরোনাম', 'string', { required: true }),
    defineField({ name: 'type', type: 'string', title: 'ধরন', options: { list: [{ title: 'ভিডিও', value: 'video' }, { title: 'খবর', value: 'press' }, { title: 'সাক্ষাৎকার', value: 'interview' }, { title: 'বক্তৃতা', value: 'talk' }], layout: 'radio' }, initialValue: 'video' }),
    defineField({ name: 'url', type: 'url', title: 'লিংক (YouTube বা খবরের লিংক)' }),
    defineField({ name: 'source', type: 'string', title: 'সূত্র (যেমন YouTube, Prothom Alo)' }),
    defineField({ name: 'date', type: 'date', title: 'তারিখ' }),
    defineField({ name: 'thumbnail', type: 'image', title: 'ছবি (YouTube হলে লাগবে না)' }),
  ],
  orderings: [{ title: 'তারিখ', name: 'date', by: [{ field: 'date', direction: 'desc' }] }],
  preview: { select: { title: 'title_bn', subtitle: 'source', media: 'thumbnail' } },
})

export const photo = defineType({
  name: 'photo', title: 'গ্যালারি / Photos', type: 'document',
  fields: [
    defineField({ name: 'image', type: 'image', title: 'ছবি', options: { hotspot: true }, validation: (r) => r.required() }),
    ...bi('caption', 'ক্যাপশন'),
    defineField({ name: 'date', type: 'date', title: 'তারিখ' }),
  ],
  orderings: [{ title: 'তারিখ', name: 'date', by: [{ field: 'date', direction: 'desc' }] }],
  preview: { select: { title: 'caption_bn', media: 'image' } },
})
