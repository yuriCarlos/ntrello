export interface Board {
    name: string,
    id: string,
    shortLink: string
}

export interface BoardList {
    id: string,
    name: string,
    idBoard: string
}

export interface Label {
    id: string,
    name: string,
    color: string
}

export interface Card {
    id: string,
    name: string,
    idList: string,
    idBoard: string,
    desc: string,
    labels?: Label[]
}

export interface Attachment {
    id: string,
    name: string,
    url: string,
    mimeType: string,
    isUpload: boolean
}