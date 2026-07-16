const BASE_URL = "http://127.0.0.1:3000";

async function request(endpoint) {

    const response = await fetch(
        `${BASE_URL}${endpoint}`
    );

    if (!response.ok) {

        throw new Error(
            `Request failed: ${response.status}`
        );

    }

    return response.json();

}

export const SparkApi = {

    getProducts() {

        return request("/api/products");

    },

    getUsers() {

        return request("/api/system-users");

    },

    getSystemHealth() {

        return request("/api/system-health");

    },

    getNotifications() {

        return request("/api/notification-status");

    },

    getReports() {

        return request("/api/reports/monthly");

    }

};