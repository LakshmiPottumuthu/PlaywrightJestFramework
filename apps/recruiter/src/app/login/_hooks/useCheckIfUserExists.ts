import { useCheckUserByEmail } from '@/services/auth/auth.queries';

export const useCheckIfUserExists = () => {
    const { mutateAsync: checkUserByEmail } = useCheckUserByEmail();

    const isRegisteredUser = async (email: string) => {
        let message = '';
        try {
            const response = await checkUserByEmail({ email });
            message = response.message;
        } catch (e) {
            message = (e as Error).message;
        }

        const userExists = message.includes('User Exists');

        return userExists;
    };

    return { isRegisteredUser };
};
