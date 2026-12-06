import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './sanity/schemas'

import {table} from '@sanity/table'

export default defineConfig({
  basePath: '/admin',
  name: 'default',
  title: 'Growthora Insights',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'x5yapanw',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [structureTool(), table()],
  schema: {
    types: schemaTypes,
  },
})
