'use client'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './sanity/schemaTypes'
import { projectId, dataset, apiVersion } from './sanity/env'

export default defineConfig({
  name: 'shakib',
  title: 'সাকিব আরাফাত — অ্যাডমিন',
  basePath: '/studio',
  projectId: projectId || 'missing',
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('কন্টেন্ট')
          .items([
            S.listItem().title('সাইট সেটিংস').id('settings').child(S.document().schemaType('settings').documentId('settings')),
            S.divider(),
            S.documentTypeListItem('post').title('লেখা'),
            S.documentTypeListItem('venture').title('উদ্যোগ'),
            S.documentTypeListItem('milestone').title('পথচলা'),
            S.documentTypeListItem('mediaItem').title('মিডিয়া'),
            S.documentTypeListItem('photo').title('গ্যালারি'),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  document: {
    newDocumentOptions: (prev) => prev.filter((t) => t.templateId !== 'settings'),
    actions: (prev, ctx) => (ctx.schemaType === 'settings' ? prev.filter((a) => !['delete', 'duplicate', 'unpublish'].includes(a.action || '')) : prev),
  },
})
