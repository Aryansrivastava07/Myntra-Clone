export type userSchema = {
    name:string,
    phone:String,
    otp?:{
        val:number,
        expiresIN:string
    }
}