import { defineType, defineField } from 'sanity'
import { bi } from './helpers'

export const settings = defineType({
  name: 'settings',
  title: 'সাইট সেটিংস',
  type: 'document',
  groups: [
    { name: 'hero', title: 'হোম / Hero', default: true },
    { name: 'about', title: 'আমার কথা' },
    { name: 'contact', title: 'যোগাযোগ' },
  ],
  fields: [
    ...bi('name', 'নাম', 'string', { group: 'hero' }),
    ...bi('kicker', 'ছোট পরিচয় (যেমন: উদ্যোক্তা · লেখক)', 'string', { group: 'hero' }),
    ...bi('tagline', 'এক-দুই লাইনের পরিচয়', 'text', { group: 'hero' }),
    defineField({ name: 'heroImage', title: 'বড় কভার ছবি (পুরো স্ক্রিন)', type: 'image', options: { hotspot: true }, group: 'hero' }),
    defineField({
      name: 'stats', title: 'সংখ্যাগুলো', type: 'array', group: 'hero',
      of: [{ type: 'object', fields: [
        { name: 'value', type: 'string', title: 'সংখ্যা (যেমন 64)' },
        { name: 'label_bn', type: 'string', title: 'লেখা (বাংলা)' },
        { name: 'label_en', type: 'string', title: 'লেখা (English)' },
      ], preview: { select: { title: 'value', subtitle: 'label_bn' } } }],
    }),
    defineField({ name: 'portrait', title: 'নিজের ছবি (আমার কথা অংশে)', type: 'image', options: { hotspot: true }, group: 'about' }),
    ...bi('aboutShort', 'ছোট পরিচিতি (হোমপেজে)', 'text', { group: 'about' }),
    ...bi('aboutBody', 'পুরো গল্প (আমার কথা পেজ)', 'body', { group: 'about' }),
    ...bi('quote', 'প্রিয় উক্তি', 'text', { group: 'about' }),
    defineField({ name: 'email', type: 'string', title: 'ইমেইল', group: 'contact' }),
    defineField({ name: 'phone', type: 'string', title: 'ফোন (ঐচ্ছিক)', group: 'contact' }),
    ...bi('location', 'লোকেশন', 'string', { group: 'contact' }),
    defineField({
      name: 'socials', title: 'সোশ্যাল লিংক', type: 'object', group: 'contact',
      fields: ['facebook', 'youtube', 'instagram', 'linkedin', 'x'].map((n) => ({ name: n, type: 'url', title: n })),
    }),
  ],
  preview: { prepare: () => ({ title: 'সাইট সেটিংস' }) },
})
