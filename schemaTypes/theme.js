import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'theme',
  title: 'Theme',
  type: 'document',

     __experimental_actions: ['update', 'publish'], 

  fields: [
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
    }),

    defineField({
      name: 'banner',
      title: 'Banner Image',
      type: 'image',
    }),

    defineField({
      name: 'primaryColor',
      title: 'Primary Color',
      type: 'color',
    }),
  ],
})
