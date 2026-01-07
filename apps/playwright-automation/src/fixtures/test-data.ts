import { TestEnvironment } from './test-environment';

/**
 * Test data for user registration and login
 */
export interface UserData {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    companyName?: string;
    phoneNumber?: string;
}

/**
 * Test data for job postings
 */
export interface JobData {
    title: string;
    description: string;
    location: string;
    salary?: {
        min: number;
        max: number;
        currency: string;
        period: string;
    };
    contractType: string;
    category: string;
}

/**
 * Validation test cases
 */
export interface ValidationCase {
    input: string;
    expected: 'valid' | 'invalid';
    description: string;
    errorMessage?: string;
}

/**
 * Invalid email test cases
 */
export const emailValidationCases: ValidationCase[] = [
    { input: '', expected: 'invalid', description: 'Empty email', errorMessage: 'Email is required' },
    {
        input: 'invalid',
        expected: 'invalid',
        description: 'Email without @',
        errorMessage: 'Please enter a valid email address',
    },
    {
        input: 'invalid@',
        expected: 'invalid',
        description: 'Email without domain',
        errorMessage: 'Please enter a valid email address',
    },
    {
        input: '@invalid.com',
        expected: 'invalid',
        description: 'Email without username',
        errorMessage: 'Please enter a valid email address',
    },
    {
        input: 'invalid@invalid',
        expected: 'invalid',
        description: 'Email without TLD',
        errorMessage: 'Please enter a valid email address',
    },
    {
        input: 'spaces in@email.com',
        expected: 'invalid',
        description: 'Email with spaces',
        errorMessage: 'Please enter a valid email address',
    },
    { input: 'test@example.com', expected: 'valid', description: 'Valid standard email' },
    { input: 'user.name@company.co.uk', expected: 'valid', description: 'Valid email with dots and country TLD' },
    { input: 'test+tag@domain.org', expected: 'valid', description: 'Valid email with plus sign' },
];

/**
 * Password validation test cases
 */
export const passwordValidationCases: ValidationCase[] = [
    { input: '', expected: 'invalid', description: 'Empty password', errorMessage: 'Password is required' },
    {
        input: '12345',
        expected: 'invalid',
        description: 'Less than 6 characters',
        errorMessage: 'Password must contain at least 6 characters',
    },
    { input: '123456', expected: 'valid', description: 'Exactly 6 characters' },
    { input: 'password', expected: 'valid', description: 'Valid simple password' },
    { input: 'Password123!', expected: 'valid', description: 'Strong password with mixed case, numbers and symbols' },
];

/**
 * Name validation test cases
 */
export const nameValidationCases: ValidationCase[] = [
    { input: '', expected: 'invalid', description: 'Empty name', errorMessage: 'Name is required' },
    { input: 'J', expected: 'valid', description: 'Single character name' },
    { input: 'John', expected: 'valid', description: 'Standard name' },
    { input: 'Jean-Claude', expected: 'valid', description: 'Hyphenated name' },
    { input: 'João', expected: 'valid', description: 'Name with special characters' },
    { input: 'Van Der Berg', expected: 'valid', description: 'Name with spaces' },
];

/**
 * Job posting test data
 */
export const validJobData: JobData[] = [
    {
        title: 'Senior Software Engineer',
        description:
            'We are looking for an experienced software engineer to join our team. You will be responsible for developing scalable applications using modern technologies.',
        location: 'London, UK',
        salary: {
            min: 45000,
            max: 65000,
            currency: 'GBP',
            period: 'annum',
        },
        contractType: 'Permanent',
        category: 'Information Technology',
    },
    {
        title: 'Marketing Manager',
        description:
            'Join our marketing team to drive growth and brand awareness. Experience in digital marketing and campaign management required.',
        location: 'Manchester, UK',
        salary: {
            min: 35000,
            max: 50000,
            currency: 'GBP',
            period: 'annum',
        },
        contractType: 'Permanent',
        category: 'Marketing & Communications',
    },
];

/**
 * Job validation test cases
 */
export const jobValidationCases = {
    title: [
        { input: '', expected: 'invalid', description: 'Empty job title', errorMessage: 'Job title is required' },
        { input: 'Dev', expected: 'valid', description: 'Short job title' },
        {
            input: 'Senior Full Stack Developer with React and Node.js Experience',
            expected: 'valid',
            description: 'Long detailed job title',
        },
        {
            input: 'A'.repeat(71),
            expected: 'invalid',
            description: 'Job title over 70 characters',
            errorMessage: 'Job title must not exceed 70 characters',
        },
    ] as ValidationCase[],

    description: [
        {
            input: '',
            expected: 'invalid',
            description: 'Empty job description',
            errorMessage: 'Job description is required',
        },
        { input: 'Great job opportunity.', expected: 'valid', description: 'Short job description' },
        { input: 'A'.repeat(5000), expected: 'valid', description: 'Very long job description' },
    ] as ValidationCase[],

    location: [
        { input: '', expected: 'invalid', description: 'Empty location', errorMessage: 'Location is required' },
        { input: 'London', expected: 'valid', description: 'City only' },
        { input: 'London, UK', expected: 'valid', description: 'City and country' },
        { input: 'Remote', expected: 'valid', description: 'Remote location' },
    ] as ValidationCase[],
};

/**
 * Generate random user data
 */
export function generateRandomUser(): UserData {
    const timestamp = Date.now();
    return {
        email: `test.user.${timestamp}@example.com`,
        password: 'TestPassword123!',
        firstName: `TestUser${timestamp}`.substring(0, 20),
        lastName: `LastName${timestamp}`.substring(0, 20),
        companyName: `Test Company ${timestamp}`,
    };
}

/**
 * Job posting form validation test cases
 */
export const jobPostingValidationCases = {
    jobTitle: [
        { input: '', expected: 'invalid', description: 'Empty job title', errorMessage: 'Please provide a job title' },
        { input: 'Dev', expected: 'valid', description: 'Short job title' },
        { input: 'Software Engineer', expected: 'valid', description: 'Standard job title' },
        {
            input: 'Senior Full Stack Developer with React and Node.js Experience',
            expected: 'valid',
            description: 'Long detailed job title',
        },
        {
            input: 'A'.repeat(100),
            expected: 'invalid',
            description: 'Very long job title',
            errorMessage: 'Job title too long',
        },
    ] as ValidationCase[],

    jobDescription: [
        {
            input: '',
            expected: 'invalid',
            description: 'Empty job description',
            errorMessage: 'Job description is required',
        },
        {
            input: 'Great job opportunity.',
            expected: 'invalid',
            description: 'Very short description',
            errorMessage: 'Must be at least 200',
        },
        {
            input: 'A'.repeat(50),
            expected: 'invalid',
            description: 'Short description under 200 chars',
            errorMessage: 'Must be at least 200',
        },
        { input: 'A'.repeat(200), expected: 'valid', description: 'Minimum valid description length' },
        {
            input: 'We are looking for an experienced software engineer to join our dynamic team. The ideal candidate will have strong programming skills, experience with modern web technologies, and a passion for creating innovative solutions. You will work on exciting projects, collaborate with talented colleagues, and have opportunities for professional growth and development in a supportive environment.',
            expected: 'valid',
            description: 'Detailed job description',
        },
    ] as ValidationCase[],

    salary: [
        { input: '', expected: 'invalid', description: 'Empty salary', errorMessage: 'Salary is required' },
        { input: '-1000', expected: 'invalid', description: 'Negative salary', errorMessage: 'Invalid salary amount' },
        { input: '0', expected: 'invalid', description: 'Zero salary', errorMessage: 'Invalid salary amount' },
        { input: '1000', expected: 'valid', description: 'Low but valid salary' },
        { input: '50000', expected: 'valid', description: 'Standard salary' },
        { input: '999999', expected: 'valid', description: 'High salary' },
        {
            input: 'abc',
            expected: 'invalid',
            description: 'Non-numeric salary',
            errorMessage: 'Must be a valid number',
        },
    ] as ValidationCase[],

    city: [
        { input: '', expected: 'invalid', description: 'Empty city', errorMessage: 'City is required' },
        { input: 'NYC', expected: 'valid', description: 'Short city name' },
        { input: 'New York', expected: 'valid', description: 'City with space' },
        { input: 'San Francisco', expected: 'valid', description: 'Standard city name' },
        { input: 'A'.repeat(100), expected: 'valid', description: 'Very long city name' },
    ] as ValidationCase[],

    contactName: [
        { input: '', expected: 'valid', description: 'Empty contact name (optional field)' },
        { input: 'John', expected: 'valid', description: 'Single name' },
        { input: 'John Doe', expected: 'valid', description: 'Full name' },
        { input: "Jean-Pierre O'Connor", expected: 'valid', description: 'Name with special characters' },
    ] as ValidationCase[],
};

/**
 * US States test data for location selection
 */
export const usStatesTestData = [
    'Alabama',
    'Alaska',
    'Arizona',
    'Arkansas',
    'California',
    'Colorado',
    'Connecticut',
    'Delaware',
    'Florida',
    'Georgia',
];

/**
 * Contract types test data
 */
export const contractTypesTestData = ['permanent', 'contract', 'temporary', 'part-time'];

/**
 * Salary periods test data
 */
export const salaryPeriodsTestData = ['Hourly', 'Daily', 'Weekly', 'Monthly', 'Annually'];

/**
 * Test user credentials for authentication
 * Credentials must be provided via environment variables
 */
export const testUserCredentials = {
    // Primary test account (from environment variables only)
    primary: {
        email: TestEnvironment.getUserEmail(),
        password: TestEnvironment.getUserPassword(),
    },
};

/**
 * Generate random job posting data
 */
export function generateRandomJobPosting() {
    const timestamp = Date.now();
    return {
        title: `Test Job ${timestamp}`,
        contractTypes: ['permanent'],
        reference: `REF-${timestamp}`,
        state: 'California',
        city: `Test City ${timestamp}`,
        salaryMin: '50000',
        salaryMinExpected: '50,000.00',
        salaryMax: '80000',
        salaryMaxExpected: '80,000',
        description: `This is a comprehensive test job description created at ${new Date().toISOString()} that meets the minimum 200-word requirement for successful job posting. We are seeking a highly skilled and experienced professional to join our dynamic technology team. In this exciting role, you will be responsible for designing, developing, and maintaining scalable software solutions that serve millions of users worldwide. You will work closely with cross-functional teams to deliver innovative products and features that make a real impact on our business and customers. This position offers excellent opportunities for career growth and professional development in a fast-paced, innovative environment with competitive compensation and comprehensive benefits. Key responsibilities include developing high-quality solutions, collaborating with teams, writing clean code, mentoring junior developers, and staying current with emerging technologies. We require strong technical skills and excellent communication abilities. The ideal candidate will have a bachelor's degree in Computer Science and 5+ years of professional experience with modern programming languages and cloud platforms. Join our team and help us build the future of technology while advancing your career in a supportive and innovative work environment.`,
        contactName: `Test Contact ${timestamp}`,
        displaySalary: true,
    };
}

/**
 * Generate random job data
 */
export function generateRandomJob(): JobData {
    const timestamp = Date.now();
    return {
        title: `Test Job ${timestamp}`,
        description: `This is a test job description created at ${new Date().toISOString()}. We are looking for qualified candidates to join our team.`,
        location: 'London, UK',
        salary: {
            min: 30000,
            max: 50000,
            currency: 'GBP',
            period: 'annum',
        },
        contractType: 'Permanent',
        category: 'Information Technology',
    };
}

/**
 * Test configuration constants
 */
export const TEST_CONFIG = {
    // Timeouts
    PAGE_LOAD_TIMEOUT: 10000,
    ELEMENT_VISIBLE_TIMEOUT: 3000,
    STATE_UPDATE_DELAY: 100,
    SUGGESTION_WAIT: 500,

    // URLs and paths
    LOGIN_PATH: '/login',
    JOB_POST_PATH: '/jobs/post',
    DASHBOARD_URL_PATTERN: /jobs/,
    JOB_POST_URL_PATTERN: /\/jobs\/post/,
    CAMPAIGNS_PATH: '/campaigns',
    CREATE_CAMPAIGN_URL_PATH: '/campaigns/create',
    CREATE_FEED_CAMPAIGN_URL_PATH: '/campaigns/create/feed',
    CREATE_MANUAL_CAMPAIGN_URL_PATH: '/campaigns/create/manual',

    // Form validation
    MIN_HEADING_COUNT: 0,
    MIN_STATE_OPTIONS: 10,
    MAX_SELECTION_TIME: 2000,
} as const;

/**
 * Valid job title test cases
 */
export const VALID_JOB_TITLES = [
    { input: 'A', description: 'single character (minimum valid)' },
    { input: 'Ab', description: 'two characters' },
    { input: 'Software Engineer', description: 'standard job title' },
    { input: 'Senior Software Engineer - Full Stack', description: 'complex title with punctuation' },
] as const;

/**
 * Special character job title test cases
 */
export const SPECIAL_CHARACTER_TITLES = [
    { input: 'Software Engineer (Remote)', description: 'parentheses' },
    { input: 'C++ Developer', description: 'plus signs' },
    { input: 'UX/UI Designer', description: 'forward slash' },
    { input: 'Marketing Manager - Digital', description: 'hyphen' },
    { input: 'Senior .NET Developer', description: 'period' },
    { input: 'Data Analyst & Scientist', description: 'ampersand' },
    { input: 'Manager – Strategy', description: 'em dash' },
] as const;

/**
 * Auto-suggestion test inputs
 */
export const AUTO_SUGGESTION_INPUTS = ['Software', 'Manager', 'Developer'] as const;

/**
 * Contract type test sequences
 */
export const CONTRACT_TYPE_SEQUENCE = ['contract', 'temporary', 'part-time', 'permanent'] as const;
export const RAPID_CLICK_SEQUENCE = ['contract', 'temporary', 'contract', 'permanent', 'part-time'] as const;

/**
 * State selection test data
 */
export const STATE_TEST_SEQUENCE = ['California', 'Texas', 'New York'] as const;

/**
 * Valid city test cases
 */
export const VALID_CITIES = ['Los Angeles', 'San Francisco', 'New York', 'Chicago'] as const;

/**
 * Special character city test cases
 */
export const SPECIAL_CHARACTER_CITIES = ['Saint-Jean-de-Luz', "O'Fallon", 'Los Angeles-Long Beach'] as const;

/**
 * Valid salary input test cases
 * Note: Application formats salaries with thousand separators and decimal places
 */
export const VALID_SALARY_INPUTS = [
    { input: '1000', expected: '1,000', description: 'standard salary (no decimals)' },
    { input: '50000', expected: '50,000', description: 'typical salary amount' },
    { input: '100000', expected: '100,000', description: 'high salary amount' },
    { input: '50000.00', expected: '50,000.00', description: 'salary with decimals' },
] as const;

/**
 * Valid salary range test cases
 * Note: Application formats salaries with thousand separators. Min gets .00, max doesn't.
 */
export const VALID_SALARY_RANGES = [
    { min: '45000', minExpected: '45,000.00', max: '55000', maxExpected: '55,000' },
    { min: '30000', minExpected: '30,000.00', max: '80000', maxExpected: '80,000' },
    { min: '50000', minExpected: '50,000.00', max: '50000', maxExpected: '50,000' }, // Equal values
] as const;

/**
 * Valid job description test cases
 */
export const VALID_JOB_DESCRIPTIONS = [
    'This is a basic job description.',
    'A longer job description with multiple sentences. This includes various details about the role and requirements.',
    'Job description with special characters: @#$%^&*()_+-=[]{}|;:,.<>?',
] as const;

/**
 * Formatted job description with multiple elements
 * Note: Application uses <p> tags for paragraphs and preserves br tags
 */
export const FORMATTED_JOB_DESCRIPTION =
    `<p>Job Description with Multiple Elements:</p><p>• Bullet point 1<br/>• Bullet point 2</p><p>Requirements:<br/>- 5+ years experience<br/>- Strong communication skills</p><p>Contact: jobs@company.com</p>` as const;

/**
 * Expected output when job description is retrieved (br tags are preserved)
 */
export const FORMATTED_JOB_DESCRIPTION_EXPECTED =
    `<p>Job Description with Multiple Elements:</p><p>• Bullet point 1<br/>• Bullet point 2</p><p>Requirements:<br/>- 5+ years experience<br/>- Strong communication skills</p><p>Contact: jobs@company.com</p>` as const;

/**
 * Valid contact name test cases
 */
export const VALID_CONTACT_NAMES = ['John Doe', 'Dr. Elizabeth Johnson', 'Mary-Jane Smith', 'José García'] as const;

/**
 * Checkbox toggle test sequence
 */
export const CHECKBOX_TOGGLE_SEQUENCE = [true, false, true, false] as const;

/**
 * Complete form test data
 */
export const FORM_TEST_DATA = {
    title: 'Test Job Position',
    contractType: 'contract' as const,
    state: 'Texas',
    city: 'Austin',
    salaryMin: '45000',
    salaryMinExpected: '45,000.00',
    salaryMax: '65000',
    salaryMaxExpected: '65,000',
    description: 'This is a comprehensive test job description with sufficient content.',
    contactName: 'John Smith',
} as const;

/**
 * E2E Job Posting Test Data
 */
export const E2E_JOB_POSTING_DATA = {
    COMPLETE_JOB: {
        title: 'Senior Software Engineer',
        contractTypes: ['contract'],
        reference: 'REF-E2E-001',
        state: 'California',
        city: 'San Francisco',
        salaryMin: '100000',
        salaryMax: '150000',
        description:
            'We are seeking a highly skilled and experienced Senior Software Engineer to join our dynamic technology team working on cutting-edge projects that impact millions of users worldwide. In this exciting role, you will be responsible for designing, developing, and maintaining scalable software solutions using modern technologies and best practices in software development. You will work closely with cross-functional teams including product managers, designers, DevOps engineers, and quality assurance specialists to deliver innovative products and features that make a real impact on our business objectives and customer satisfaction. This position offers excellent opportunities for career growth, professional development, and technical advancement in a fast-paced, innovative environment with competitive compensation, comprehensive benefits package, flexible working arrangements, and opportunities for continuous learning. Key responsibilities include developing high-quality software solutions, collaborating with diverse teams, writing clean and maintainable code, mentoring junior developers, conducting code reviews, participating in architectural decisions, and staying current with emerging technologies and industry trends. We require strong technical skills in modern programming languages, excellent communication abilities, problem-solving expertise, and leadership qualities. The ideal candidate will have a bachelor degree in Computer Science or related field, 5+ years of professional software development experience with modern programming languages and frameworks, experience with cloud platforms and microservices architecture, knowledge of agile development methodologies, and demonstrated ability to work effectively in collaborative team environments. Join our innovative team and help us build the future of technology while advancing your career in a supportive, inclusive, and dynamic work environment that values creativity, innovation, and professional excellence.',
        contactName: 'John Smith',
        displaySalary: true,
    },
    BOOSTED_JOB: {
        title: 'Senior Software Engineer',
        contractTypes: ['permanent'],
        state: 'California',
        city: 'San Francisco',
        fullLocation: 'San Francisco, California',
        salaryMin: '80000',
        salaryMax: '120000',
        description: `We are seeking an experienced Senior Software Engineer to join our growing team. As a Senior Software Engineer, you will play a crucial role in designing, developing, and maintaining our cutting-edge software solutions. You will work closely with cross-functional teams to deliver high-quality products that meet our clients' needs.

Key Responsibilities:
- Design and develop scalable, robust software applications using modern technologies and best practices
- Lead technical discussions and provide architectural guidance to the development team
- Collaborate with product managers, designers, and other stakeholders to understand requirements and translate them into technical solutions
- Mentor junior developers and contribute to their professional growth through code reviews and knowledge sharing
- Participate in agile ceremonies including sprint planning, daily standups, and retrospectives
- Write clean, maintainable, and well-documented code following industry standards
- Troubleshoot and resolve complex technical issues in production environments
- Stay current with emerging technologies and industry trends to continuously improve our development processes

Required Qualifications:
- Bachelor's degree in Computer Science, Software Engineering, or related field
- 5+ years of professional software development experience
- Strong proficiency in modern programming languages such as Java, Python, or JavaScript/TypeScript
- Experience with cloud platforms (AWS, Azure, or GCP) and microservices architecture
- Solid understanding of software design patterns, data structures, and algorithms
- Excellent problem-solving skills and attention to detail
- Strong communication skills and ability to work effectively in a team environment

We offer competitive compensation, comprehensive benefits, and opportunities for professional growth in a dynamic and innovative environment.`,
        budget: '50',
    },
    MINIMAL_JOB: {
        title: 'Test Minimal Job',
        state: 'California',
        city: 'Los Angeles',
        salaryMin: '50000',
        salaryMax: '70000',
        description:
            'This is a comprehensive test job description that meets the minimum word count requirement of 200 words for successful form validation and submission. We are seeking a qualified and motivated professional to join our innovative and dynamic team working on exciting projects and initiatives. The role involves working with cutting-edge technologies, modern development frameworks, and industry best practices while collaborating with cross-functional teams and contributing to exciting projects that make a real and meaningful impact on our organization and customers. The ideal candidate will have strong technical skills, excellent communication abilities, problem-solving expertise, and a genuine passion for continuous learning, professional growth, and career advancement in a supportive team environment. We offer competitive compensation packages, comprehensive benefits including health insurance and retirement planning, flexible working arrangements, professional development opportunities, and a supportive work environment that actively fosters professional development, career advancement, and personal growth. This position provides excellent opportunities to work on challenging and rewarding projects, learn new technologies and methodologies, gain valuable industry experience, and make meaningful contributions to our organization while building lasting professional relationships. We value diversity, inclusion, collaboration, innovation, and teamwork, and we are fully committed to creating an environment where all team members can thrive, succeed, and reach their full potential. Join us in building innovative solutions that make a positive difference in the world while advancing your career in a dynamic, exciting, and rapidly growing organization that values excellence and professional achievement.',
    },
};

/**
 * Cover letter for job applications
 */
export const COVER_LETTER_TEXT =
    'I am very interested in this Senior Software Engineer position. With over 5 years of experience in software development and a strong background in modern technologies, I believe I would be a great fit for this role. I look forward to discussing how my skills and experience can contribute to your team.';

export const CAMPAIGN_STEP1_VALIDATIONS = {
    CAMPAIGN_NAME_UNIQUE: 'Must be unique for this client',
    CAMPAIGN_NAME_REQUIRED: 'Please provide a campaign name',
    CAMPAIGN_NAME_LENGTH: 'Campaign name cannot be longer than 40 characters',
};
