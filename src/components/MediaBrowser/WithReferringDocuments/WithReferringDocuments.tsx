import type {FC, ReactNode} from 'react'
import {type DocumentField, type SanityDocument, useReferringDocuments} from 'sanity'

// An empty field list makes `useReferringDocuments` return full documents, which previews need
const FULL_DOCUMENTS: DocumentField[] = []

type WithReferringDocumentsProps = {
  children: (props: {isLoading: boolean; referringDocuments: SanityDocument[]}) => ReactNode
  id: string
}

export const WithReferringDocuments: FC<WithReferringDocumentsProps> = ({children, id}) =>
  children(useReferringDocuments(id, FULL_DOCUMENTS))
