import { defineField, defineType } from 'sanity'

export const insight = defineType({
  name: 'insight',
  title: 'Insight',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'White Paper', value: 'White Paper' },
          { title: 'Case Study', value: 'Case Study' },
          { title: 'Trend Report', value: 'Trend Report' },
        ]
      }
    }),
    defineField({
      name: 'summary_en',
      title: 'Summary (English)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'summary_id',
      title: 'Summary (Indonesian)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'body_en',
      title: 'Body (English)',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'body_id',
      title: 'Body (Indonesian)',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
    },
  },
})
