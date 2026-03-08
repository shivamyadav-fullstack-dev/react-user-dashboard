export const getUsers = async () => {
    // eslint-disable-next-line no-useless-catch
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) {
            throw new Error("Failed to fetch users");
        }
        return await res.json();
    } catch (error) {
        throw error;
    }
};