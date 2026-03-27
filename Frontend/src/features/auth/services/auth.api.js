import axios from "axios"


const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})

export async function register({ username, email, password }) {

    try {
        const response = await api.post('/api/auth/register', {
            username, email, password
        })

        // Store token in localStorage
        if (response.data.token) {
            localStorage.setItem('interview_ai_token', response.data.token)
        }

        return response.data

    } catch (err) {
        let errorMessage = "Registration failed"
        
        if (err.response?.data?.message) {
            errorMessage = err.response.data.message
        } else if (err.response?.status === 400) {
            errorMessage = "Invalid input or account already exists"
        } else if (err.response?.status === 500) {
            errorMessage = "Server error. Please try again later."
        }
        
        console.log(err)
        const error = new Error(errorMessage)
        throw error
    }

}

export async function login({ email, password }) {

    try {
        const response = await api.post("/api/auth/login", {
            email, password
        })

        // Store token in localStorage
        if (response.data.token) {
            localStorage.setItem('interview_ai_token', response.data.token)
            // Add token to axios headers for future requests
            api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`
        }

        return response.data

    } catch (err) {
        let errorMessage = "Login failed"
        
        if (err.response?.data?.message) {
            errorMessage = err.response.data.message
        } else if (err.response?.status === 400) {
            errorMessage = "Invalid email or password"
        } else if (err.response?.status === 401) {
            errorMessage = "Unauthorized"
        } else if (err.response?.status === 500) {
            errorMessage = "Server error. Please try again later."
        }
        
        console.log(err)
        const error = new Error(errorMessage)
        throw error
    }

}

export async function logout() {
    try {
        const response = await api.get("/api/auth/logout")

        // Clear token from localStorage
        localStorage.removeItem('interview_ai_token')
        delete api.defaults.headers.common['Authorization']

        return response.data

    } catch (err) {
        console.log(err)
        // Clear token even if request fails
        localStorage.removeItem('interview_ai_token')
        delete api.defaults.headers.common['Authorization']
        throw err
    }
}

export async function getMe() {

    try {
        const response = await api.get("/api/auth/get-me")

        return response.data

    } catch (err) {
        console.log(err)
        throw err
    }

}

// Initialize token from localStorage when app loads
export function initializeAuthToken() {
    const token = localStorage.getItem('interview_ai_token')
    if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
}