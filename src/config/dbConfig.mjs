import mongoose from 'mongoose';

export async function connectDB(){
    try{
        await mongoose.connect('mongodb+srv://grupo-19:grupo-19@cluster0.blryo.mongodb.net/NodeMod3Cohorte5');
        console.log('Conexion exitosa a MongoDB');
    } catch (error){
        console.error('Error al conectar a MongoDB', error);
        Process.exit(1)
    }
}