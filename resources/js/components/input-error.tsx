export function InputError({ message }: { message?: string }) {
    if (!message) {
        return null;
    }

    return <p className="text-sm text-red-600 dark:text-red-500">{message}</p>;
}
