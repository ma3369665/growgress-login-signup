import { isAbove18 } from "../Helpers/DateCheack"

export const validations = {
    password: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
    mail: /(?:[a-z0-9!#$%&'*+\x2f=?^_`\x7b-\x7d~\x2d]+(?:\.[a-z0-9!#$%&'*+\x2f=?^_`\x7b-\x7d~\x2d]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9\x2d]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9\x2d]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9\x2d]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/
}
export const validateInput = {
    name: {
        required: {
            value: true,
            message: "please enter your Name"
        }
    },
    mail: {
        required: { value: true, message: "please enter your Mail" }, pattern: {
            value:
                validations.mail, message: "please enter a valid e-mail"
        }
    },
    password: {
        required: { value: true, message: "please enter your Password" }, pattern: {
            value: validations.password,
            message: "Minimum eight characters, at least one letter, one number and one special character"
        }
    },
    repasword: (watch) => {
        return{
            required: { value: true, message: "please enter your password" }, validate:
            (value) => {
                if (watch("Password") === value) {
                    return true
                }
                return "Password doesnt match"
            }
        }
    },
    date: {
        required: {
            value: true, message: "please enter your birth date"
        }, validate: (value) => {
            if (isAbove18(value)) {
                return true
            }
            return "minimum age 18 years"

        }
    },
    gender: {
        required: { value: true, message: "please select your gender" },
        validate: (value) => value === "Male" || value === "Female" || "gender must be male or female"
    }

}