export interface ITrainer {
    _id: string
    User: string
    Specialty?: string
    Certifications: string[]
    Clients: string[]
    Bio?: string
    ExperienceYears?: number
    Rating: {
        average: number
        count: number
    }
    AvailableForHire: boolean
    SocialMediaLinks?: {
        instagram?: string
        youtube?: string
        facebook?: string
    }
    createdAt: string
    updatedAt: string
}