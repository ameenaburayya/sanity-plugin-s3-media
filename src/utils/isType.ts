import {type SchemaType} from 'sanity'

/**
 * Check if the schema type is, or extends, the type with the given name.
 *
 * Studio 6.27 only exports `_isType` from `sanity` and Studio 7 only from its private internals,
 * so the plugin keeps its own copy to support both.
 *
 * @param schemaType - The schema type to check
 * @param typeName - Name of the type to look for in the type chain
 * @returns True if the schema type or one of its parent types has the given name
 */
export function isType(schemaType: SchemaType, typeName: string): boolean {
  if (schemaType.name === typeName) {
    return true
  }

  return schemaType.type ? isType(schemaType.type, typeName) : false
}
