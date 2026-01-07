export const useRouter = () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
});

export const usePathname = () => '/mock-path';

export const useSearchParams = () => new URLSearchParams('foo=bar');

export const useParams = () => ({ id: 'mock-id' });
