export interface IClient {
    _id: string
    User: string
    Trainer?: string
    FitnessGoals: string[]
    PreferredWorkoutTypes: string[]
    DietaryPreferences: string[]
    Restrictions: string[]
    lastActive?: Date;
    createdAt?: string;
    updatedAt?: string;
}
