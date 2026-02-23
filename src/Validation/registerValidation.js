import * as zod from "zod" ;
import { isAbove18 } from "../Helpers/DateCheack";
import { validations } from "./validation";
export const registerSchema = zod.object({
    name : zod.string().nonempty("name is required")
    .min(5,"name must be minmum 5 chars")
    .max(20,"name must be maximum 20 chars") , 
    email : zod.string().nonempty("Mail is required")
    .regex(validations.mail , "mail not valid") ,
    password : zod.string().nonempty("please enter your Password")
    .regex(validations.password , "Minimum eight characters, at least one letter, one number and one special character"),
    rePassword : zod.string()
    .nonempty("please enter your password") ,
    dateOfBirth : zod.string()
    .nonempty("please enter your birth date")
    .refine((value)=> isAbove18(value), "minimum age 18 years") , 
    gender :zod.string()
    .nonempty("please select your gender")
    .refine(
      (val) => val === "male" || val === "female",
      "gender must be Male or Female"
    )
}).refine((data)=> data.password === data.rePassword , {message : "Password doesnt match" , path : ["rePassword"]})
