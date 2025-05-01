export interface IUserInformation {
    _id: string;
    FirstName: string;
    LastName: string;
    PhoneNumber: string;
    Dateofbirth: Date;
    Gender: 'Male' | 'Female';
    Address: {
        Country: string;
        State: string;
        City: string;
        ZipCode: string;
        Street: string;
    };
    Height: number;
    Weight: number;
    FitnessLevel: 'beginner' | 'intermediate' | 'advanced';
    HealthConditions: string[];
    Goals: string[];
    User: string;
    createdAt: string;
    updatedAt: string;
}
