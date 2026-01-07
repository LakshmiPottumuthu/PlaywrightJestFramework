export enum JobStatus {
    Active = 'Active',
    Paused = 'Paused',
    Expired = 'Expired',
}

export enum ContractType {
    FullTime = 'full_time',
    PartTime = 'part_time',
    Contract = 'contract',
    Temporary = 'temporary',
    Other = 'other',
}

export enum SalaryPeriod {
    Hour = 'hour',
    Day = 'day',
    Week = 'week',
    Month = 'month',
    Year = 'year',
}

export enum JobType {
    Basic = 'Basic',
    Boosted = 'Boosted',
}

export type Job = {
    job_hash: string;
    campaign_hash: string;
    poster_hash: string;
    title: string;
    description: string;
    contract: ContractType;
    type: JobType;
    salary: {
        currency: string;
        period: SalaryPeriod;
        min: number;
        max: number;
        displayed: boolean;
    };
    location: {
        location_hash: string;
        readonly name: string;
        readonly city: string;
        readonly state: string;
        readonly postcode: string;
        readonly country: string;
        readonly latitude: number;
        readonly longitude: number;
    };
    status: JobStatus;
    metadata: {
        created: string;
        updated: string;
        published: string;
        closed: string;
    };
    applicantsCount: number;
    budgetUsed: number;
    budgetLimit: number;
    cpa: number;
};

export const mockedJobs: Job[] = [
    {
        job_hash: 'job_123abc',
        campaign_hash: 'camp_001',
        poster_hash: 'user_789xyz',
        title: 'Frontend Developer',
        description:
            'We are looking for a skilled Frontend Developer proficient in React and TypeScript to join our team. You will collaborate closely with designers and backend engineers to deliver seamless user experiences.',
        contract: ContractType.FullTime,
        salary: {
            currency: 'EUR',
            period: SalaryPeriod.Month,
            min: 3000,
            max: 4500,
            displayed: true,
        },
        location: {
            location_hash: 'loc_001',
            name: 'TechHub Offices',
            city: 'Timișoara',
            state: 'Timiș',
            postcode: '300001',
            country: 'Romania',
            latitude: 45.7489,
            longitude: 21.2087,
        },
        type: JobType.Basic,
        status: JobStatus.Active,
        metadata: {
            created: '2025-10-20T09:00:00Z',
            updated: '2025-10-25T12:00:00Z',
            published: '2025-10-21T09:00:00Z',
            closed: '',
        },
        applicantsCount: 0,
        budgetLimit: 5000,
        budgetUsed: 2000,
        cpa: 3.24,
    },
    {
        job_hash: 'job_456def',
        campaign_hash: 'camp_002',
        poster_hash: 'org_112abc',
        title: 'Backend Engineer (NestJS)',
        description:
            'Join our backend team and help build a scalable REST and GraphQL API using NestJS and PostgreSQL. Experience with Docker and Kubernetes is a plus.',
        contract: ContractType.Contract,
        salary: {
            currency: 'USD',
            period: SalaryPeriod.Month,
            min: 4000,
            max: 6000,
            displayed: true,
        },
        location: {
            location_hash: 'loc_002',
            name: 'Remote Position',
            city: 'Remote',
            state: '',
            postcode: '',
            country: 'Global',
            latitude: 0,
            longitude: 0,
        },
        type: JobType.Boosted,
        status: JobStatus.Paused,
        metadata: {
            created: '2025-09-10T10:15:00Z',
            updated: '2025-09-15T16:30:00Z',
            published: '2025-09-12T08:00:00Z',
            closed: '',
        },
        applicantsCount: 13,
        budgetLimit: 5000,
        budgetUsed: 2000,
        cpa: 3.24,
    },
    {
        job_hash: 'job_789ghi',
        campaign_hash: 'camp_003',
        poster_hash: 'user_223def',
        title: 'UX/UI Designer (Intern)',
        description:
            'A great opportunity for design students to gain hands-on experience in UI/UX. You’ll work closely with senior designers on mobile and web projects.',
        contract: ContractType.FullTime,
        salary: {
            currency: 'EUR',
            period: SalaryPeriod.Month,
            min: 700,
            max: 900,
            displayed: true,
        },
        location: {
            location_hash: 'loc_003',
            name: 'Creative Lab',
            city: 'Cluj-Napoca',
            state: 'Cluj',
            postcode: '400001',
            country: 'Romania',
            latitude: 46.7712,
            longitude: 23.6236,
        },
        type: JobType.Boosted,
        status: JobStatus.Active,
        metadata: {
            created: '2025-11-01T14:00:00Z',
            updated: '2025-11-02T08:30:00Z',
            published: '',
            closed: '',
        },
        applicantsCount: 0,
        budgetLimit: 5000,
        budgetUsed: 3200,
        cpa: 3.24,
    },
    {
        job_hash: 'job_987jkl',
        campaign_hash: 'camp_004',
        poster_hash: 'user_555xyz',
        title: 'DevOps Engineer',
        description:
            'Looking for an experienced DevOps Engineer familiar with AWS, Terraform, and Kubernetes. You will work on automation, CI/CD, and infrastructure scalability.',
        contract: ContractType.FullTime,
        salary: {
            currency: 'USD',
            period: SalaryPeriod.Year,
            min: 70000,
            max: 95000,
            displayed: true,
        },
        location: {
            location_hash: 'loc_004',
            name: 'Cloud Solutions SRL',
            city: 'Bucharest',
            state: 'Ilfov',
            postcode: '010101',
            country: 'Romania',
            latitude: 44.4268,
            longitude: 26.1025,
        },
        type: JobType.Boosted,
        status: JobStatus.Expired,
        metadata: {
            created: '2025-08-12T09:45:00Z',
            updated: '2025-09-01T11:10:00Z',
            published: '2025-08-15T09:00:00Z',
            closed: '',
        },
        applicantsCount: 12,
        budgetLimit: 5000,
        budgetUsed: 4500,
        cpa: 3.24,
    },
    {
        job_hash: 'job_123abc',
        campaign_hash: 'camp_001',
        poster_hash: 'user_789xyz',
        title: 'Frontend Developer',
        description:
            'We are looking for a skilled Frontend Developer proficient in React and TypeScript to join our team. You will collaborate closely with designers and backend engineers to deliver seamless user experiences.',
        contract: ContractType.FullTime,
        salary: {
            currency: 'EUR',
            period: SalaryPeriod.Month,
            min: 3000,
            max: 4500,
            displayed: true,
        },
        location: {
            location_hash: 'loc_001',
            name: 'TechHub Offices',
            city: 'Timișoara',
            state: 'Timiș',
            postcode: '300001',
            country: 'Romania',
            latitude: 45.7489,
            longitude: 21.2087,
        },
        type: JobType.Basic,
        status: JobStatus.Active,
        metadata: {
            created: '2025-10-20T09:00:00Z',
            updated: '2025-10-25T12:00:00Z',
            published: '2025-10-21T09:00:00Z',
            closed: '',
        },
        applicantsCount: 42,
        budgetLimit: 5000,
        budgetUsed: 2000,
        cpa: 3.24,
    },
    {
        job_hash: 'job_456def',
        campaign_hash: 'camp_002',
        poster_hash: 'org_112abc',
        title: 'Backend Engineer (NestJS)',
        description:
            'Join our backend team and help build a scalable REST and GraphQL API using NestJS and PostgreSQL. Experience with Docker and Kubernetes is a plus.',
        contract: ContractType.Contract,
        salary: {
            currency: 'USD',
            period: SalaryPeriod.Month,
            min: 4000,
            max: 6000,
            displayed: true,
        },
        location: {
            location_hash: 'loc_002',
            name: 'Remote Position',
            city: 'Remote',
            state: '',
            postcode: '',
            country: 'Global',
            latitude: 0,
            longitude: 0,
        },
        type: JobType.Boosted,
        status: JobStatus.Paused,
        metadata: {
            created: '2025-09-10T10:15:00Z',
            updated: '2025-09-15T16:30:00Z',
            published: '2025-09-12T08:00:00Z',
            closed: '',
        },
        applicantsCount: 125,
        budgetLimit: 5000,
        budgetUsed: 2000,
        cpa: 3.24,
    },
    {
        job_hash: 'job_789ghi',
        campaign_hash: 'camp_003',
        poster_hash: 'user_223def',
        title: 'UX/UI Designer (Intern)',
        description:
            'A great opportunity for design students to gain hands-on experience in UI/UX. You’ll work closely with senior designers on mobile and web projects.',
        contract: ContractType.FullTime,
        salary: {
            currency: 'EUR',
            period: SalaryPeriod.Month,
            min: 700,
            max: 900,
            displayed: true,
        },
        location: {
            location_hash: 'loc_003',
            name: 'Creative Lab',
            city: 'Cluj-Napoca',
            state: 'Cluj',
            postcode: '400001',
            country: 'Romania',
            latitude: 46.7712,
            longitude: 23.6236,
        },
        type: JobType.Boosted,
        status: JobStatus.Active,
        metadata: {
            created: '2025-11-01T14:00:00Z',
            updated: '2025-11-02T08:30:00Z',
            published: '',
            closed: '',
        },
        applicantsCount: 522,
        budgetLimit: 5000,
        budgetUsed: 3200,
        cpa: 3.24,
    },
    {
        job_hash: 'job_987jkl',
        campaign_hash: 'camp_004',
        poster_hash: 'user_555xyz',
        title: 'DevOps Engineer',
        description:
            'Looking for an experienced DevOps Engineer familiar with AWS, Terraform, and Kubernetes. You will work on automation, CI/CD, and infrastructure scalability.',
        contract: ContractType.FullTime,
        salary: {
            currency: 'USD',
            period: SalaryPeriod.Year,
            min: 70000,
            max: 95000,
            displayed: true,
        },
        location: {
            location_hash: 'loc_004',
            name: 'Cloud Solutions SRL',
            city: 'Bucharest',
            state: 'Ilfov',
            postcode: '010101',
            country: 'Romania',
            latitude: 44.4268,
            longitude: 26.1025,
        },
        type: JobType.Boosted,
        status: JobStatus.Expired,
        metadata: {
            created: '2025-08-12T09:45:00Z',
            updated: '2025-09-01T11:10:00Z',
            published: '2025-08-15T09:00:00Z',
            closed: '',
        },
        applicantsCount: 8,
        budgetLimit: 5000,
        budgetUsed: 4500,
        cpa: 3.24,
    },
    {
        job_hash: 'job_123abc',
        campaign_hash: 'camp_001',
        poster_hash: 'user_789xyz',
        title: 'Frontend Developer',
        description:
            'We are looking for a skilled Frontend Developer proficient in React and TypeScript to join our team. You will collaborate closely with designers and backend engineers to deliver seamless user experiences.',
        contract: ContractType.FullTime,
        salary: {
            currency: 'EUR',
            period: SalaryPeriod.Month,
            min: 3000,
            max: 4500,
            displayed: true,
        },
        location: {
            location_hash: 'loc_001',
            name: 'TechHub Offices',
            city: 'Timișoara',
            state: 'Timiș',
            postcode: '300001',
            country: 'Romania',
            latitude: 45.7489,
            longitude: 21.2087,
        },
        type: JobType.Basic,
        status: JobStatus.Active,
        metadata: {
            created: '2025-10-20T09:00:00Z',
            updated: '2025-10-25T12:00:00Z',
            published: '2025-10-21T09:00:00Z',
            closed: '',
        },
        applicantsCount: 10000,
        budgetLimit: 5000,
        budgetUsed: 2000,
        cpa: 3.24,
    },
    {
        job_hash: 'job_456def',
        campaign_hash: 'camp_002',
        poster_hash: 'org_112abc',
        title: 'Backend Engineer (NestJS)',
        description:
            'Join our backend team and help build a scalable REST and GraphQL API using NestJS and PostgreSQL. Experience with Docker and Kubernetes is a plus.',
        contract: ContractType.Contract,
        salary: {
            currency: 'USD',
            period: SalaryPeriod.Month,
            min: 4000,
            max: 6000,
            displayed: true,
        },
        location: {
            location_hash: 'loc_002',
            name: 'Remote Position',
            city: 'Remote',
            state: '',
            postcode: '',
            country: 'Global',
            latitude: 0,
            longitude: 0,
        },
        type: JobType.Boosted,
        status: JobStatus.Paused,
        metadata: {
            created: '2025-09-10T10:15:00Z',
            updated: '2025-09-15T16:30:00Z',
            published: '2025-09-12T08:00:00Z',
            closed: '',
        },
        applicantsCount: 5,
        budgetLimit: 5000,
        budgetUsed: 2000,
        cpa: 3.24,
    },
    {
        job_hash: 'job_789ghi',
        campaign_hash: 'camp_003',
        poster_hash: 'user_223def',
        title: 'UX/UI Designer (Intern)',
        description:
            'A great opportunity for design students to gain hands-on experience in UI/UX. You’ll work closely with senior designers on mobile and web projects.',
        contract: ContractType.FullTime,
        salary: {
            currency: 'EUR',
            period: SalaryPeriod.Month,
            min: 700,
            max: 900,
            displayed: true,
        },
        location: {
            location_hash: 'loc_003',
            name: 'Creative Lab',
            city: 'Cluj-Napoca',
            state: 'Cluj',
            postcode: '400001',
            country: 'Romania',
            latitude: 46.7712,
            longitude: 23.6236,
        },
        type: JobType.Boosted,
        status: JobStatus.Active,
        metadata: {
            created: '2025-11-01T14:00:00Z',
            updated: '2025-11-02T08:30:00Z',
            published: '',
            closed: '',
        },
        applicantsCount: 74,
        budgetLimit: 5000,
        budgetUsed: 3200,
        cpa: 3.24,
    },
    {
        job_hash: 'job_987jkl',
        campaign_hash: 'camp_004',
        poster_hash: 'user_555xyz',
        title: 'DevOps Engineer',
        description:
            'Looking for an experienced DevOps Engineer familiar with AWS, Terraform, and Kubernetes. You will work on automation, CI/CD, and infrastructure scalability.',
        contract: ContractType.FullTime,
        salary: {
            currency: 'USD',
            period: SalaryPeriod.Year,
            min: 70000,
            max: 95000,
            displayed: true,
        },
        location: {
            location_hash: 'loc_004',
            name: 'Cloud Solutions SRL',
            city: 'Bucharest',
            state: 'Ilfov',
            postcode: '010101',
            country: 'Romania',
            latitude: 44.4268,
            longitude: 26.1025,
        },
        type: JobType.Boosted,
        status: JobStatus.Expired,
        metadata: {
            created: '2025-08-12T09:45:00Z',
            updated: '2025-09-01T11:10:00Z',
            published: '2025-08-15T09:00:00Z',
            closed: '',
        },
        applicantsCount: 89,
        budgetLimit: 5000,
        budgetUsed: 4500,
        cpa: 3.24,
    },
];
