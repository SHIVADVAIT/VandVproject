   export const getUserDataFromToken = () => {
        try {
            const token = localStorage.getItem('user_cred');

            if (!token) {
                console.log('No token found in localStorage.');
                return { userId: null, adminId: null };
            }

            const parsedToken = JSON.parse(token); // JSON string ko object mein convert karo
            const adminId = parsedToken.user?.AdminId || null;
            const userId = parsedToken.user?.userId || null;

          

            // Agar JWT decode bhi karna hai:
            const jwt = parsedToken.token; // assuming token string is inside `token` key
            if (!jwt) {
                return { userId, adminId };
            }

            const base64Url = jwt.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(
                atob(base64)
                    .split('')
                    .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            );

            const userData = JSON.parse(jsonPayload);
            return {
                userId: userData.userId || userId,
                adminId: userData.AdminId || adminId
            };
        } catch (error) {
            console.error('Error decoding token:', error);
            return { userId: null, adminId: null };
        }
    };