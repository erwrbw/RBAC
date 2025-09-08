export interface menuData {
  title: string
  index: string
  icon: string
  isPublic?: boolean
  children?: menuChildrenData
}

export interface menuChildrenData {
  find: any
  [x: string]: any
  title: string
  index: string
  icon: string
}
