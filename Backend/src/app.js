const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

// Error handling middleware for file upload errors
app.use((err, req, res, next) => {
    if (err.name === 'MulterError') {
        if (err.code === 'FILE_TOO_LARGE') {
            return res.status(400).json({
                message: "File is too large. Maximum file size is 5MB.",
                error: err.message
            })
        }
        return res.status(400).json({
            message: "File upload error.",
            error: err.message
        })
    }
    
    if (err.message && err.message.includes('Invalid file type')) {
        return res.status(400).json({
            message: err.message,
            error: "Only PDF and DOCX files are allowed."
        })
    }
    
    // Pass to next error handler if not a file upload error
    next(err)
})

module.exports = app