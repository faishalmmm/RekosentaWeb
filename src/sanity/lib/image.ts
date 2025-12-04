import { createImageUrlBuilder } from '@sanity/image-url'
// import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

import { dataset, projectId } from '@/sanity/env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId: projectId || '', dataset: dataset || '' })

export const urlFor = (source: any) => {
    return builder.image(source)
}
