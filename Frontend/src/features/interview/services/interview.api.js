import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
})


/**
 * @description Service to generate interview report based on user self description, resume and job description.
 */
export const generateInterviewReport = async ({ jobDescription, selfDescription, resumeFile }) => {

    const formData = new FormData()
    formData.append("jobDescription", jobDescription)
    formData.append("selfDescription", selfDescription)
    
    if (resumeFile) {
        formData.append("resume", resumeFile)
    }

    try {
        const response = await api.post("/api/interview/", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })

        return response.data
    } catch (error) {
        // Extract error message from response
        let errorMessage = error.message || "Failed to generate interview report"
        
        if (error.response) {
            // Server responded with an error status
            errorMessage = error.response.data?.message || error.response.statusText || errorMessage
            console.error("Backend error response:", {
                status: error.response.status,
                data: error.response.data
            })
        } else if (error.request) {
            // Request made but no response received
            errorMessage = "No response from server. Please check if backend is running on port 3000."
            console.error("No response from server")
        }
        
        console.error("Error generating interview report:", errorMessage)
        
        // Re-throw error with user-friendly message
        const err = new Error(errorMessage)
        err.response = error.response
        throw err
    }

}


/**
 * @description Service to get interview report by interviewId.
 */
export const getInterviewReportById = async (interviewId) => {
    const response = await api.get(`/api/interview/report/${interviewId}`)

    return response.data
}


/**
 * @description Service to get all interview reports of logged in user.
 */
export const getAllInterviewReports = async () => {
    const response = await api.get("/api/interview/")

    return response.data
}


/**
 * @description Service to generate resume pdf based on user self description, resume content and job description.
 */
export const generateResumePdf = async ({ interviewReportId }) => {
    const response = await api.post(`/api/interview/resume/pdf/${interviewReportId}`, null, {
        responseType: "blob"
    })

    return response.data
}