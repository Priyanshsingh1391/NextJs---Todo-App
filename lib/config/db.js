import mongoose from "mongoose";
export const ConnectDB = async () =>{
    await mongoose.connect('mongodb+srv://singhpriyansh1391_db_user:EEYuK1QrIIYgz7KX@cluster0.yudrvnq.mongodb.net/?appName=Cluster0')
    console.log('db connected')
}