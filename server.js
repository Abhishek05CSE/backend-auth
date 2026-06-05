import app from './src/app.js';
import connectDB from './src/config/database.js';

async function start() {
    try {
        await connectDB();
        app.listen(3000, () => {
            console.log("server is running on port 3000");
        });
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error.message);
        process.exit(1);
    }
}

start();

 