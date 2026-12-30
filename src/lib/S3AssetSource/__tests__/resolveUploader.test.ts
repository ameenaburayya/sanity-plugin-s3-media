import type {FileLike, SchemaType} from 'sanity'

import {resolveUploaderBySchemaType} from '../resolveUploader'

const schemaTypeOf = (name: string, typeName: string, options?: {accept?: string}) =>
  ({name, type: {name: typeName}, options}) as unknown as SchemaType

describe('resolveUploaderBySchemaType', () => {
  const imageSchemaType = schemaTypeOf('mediaField', 's3Image', {accept: 'image/png'})

  it('returns the first uploader matching schema type and accept rules', () => {
    const file: FileLike = new File(['image'], 'photo.png', {type: 'image/png'})

    const uploader = resolveUploaderBySchemaType(imageSchemaType, file)

    expect(uploader?.schemaTypeName).toBe('s3Image')
    expect(uploader?.accept).toBe('image/*')
  })

  it('matches a schema type that is itself an uploader type', () => {
    const file: FileLike = new File(['image'], 'photo.png', {type: 'image/png'})

    const uploader = resolveUploaderBySchemaType({name: 's3Image'} as unknown as SchemaType, file)

    expect(uploader?.schemaTypeName).toBe('s3Image')
  })

  it('returns null when schema type does not match any uploader', () => {
    const file: FileLike = new File(['image'], 'photo.png', {type: 'image/png'})

    const uploader = resolveUploaderBySchemaType(schemaTypeOf('mediaField', 'image'), file)

    expect(uploader).toBeNull()
  })

  it('returns null when schema accepts rules reject the file', () => {
    const file: FileLike = new File(['image'], 'photo.webp', {type: 'image/webp'})

    const uploader = resolveUploaderBySchemaType(imageSchemaType, file)

    expect(uploader).toBeNull()
  })

  it('falls back to empty schema accept string when schema options are missing', () => {
    const file: FileLike = new File(['archive'], 'archive.zip', {type: 'application/zip'})

    const uploader = resolveUploaderBySchemaType(
      schemaTypeOf('fieldWithoutOptions', 's3File'),
      file,
    )

    expect(uploader?.schemaTypeName).toBe('s3File')
    expect(uploader?.accept).toBe('')
  })

  it('matches the video uploader and enforces video accept rules', () => {
    const file: FileLike = new File(['video'], 'clip.mp4', {type: 'video/mp4'})

    const uploader = resolveUploaderBySchemaType(schemaTypeOf('videoField', 's3Video'), file)

    expect(uploader?.schemaTypeName).toBe('s3Video')
    expect(uploader?.accept).toBe('video/*')
  })
})
