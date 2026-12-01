export interface INoteInfo {
  _id: string
  notebookID: string
  title: string
  taskNumber: number
  finishTaskNumber: number
  inTrash: boolean
  isMark?: boolean
  isPinned?: boolean
  createDate: number
  updateDate: number
  trashData?: number
  tags?: string[]
  imageUrls?: string[]
  uncategorized?: boolean
  content?: string
}

export type INoteInfoMeta = Omit<INoteInfo, 'content'>
