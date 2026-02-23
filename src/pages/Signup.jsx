import React from 'react'
import bgImage from "../assets/bgImage.jpeg";

import {
    Input,
    Button,
    Select,
    SelectItem
} from "@heroui/react";
import { useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from '../Validation/registerValidation';
import axios from 'axios';

export default function Signup() {
    const { handleSubmit, register, formState: { errors } } = useForm({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            rePassword: "",
            dateOfBirth: "",
            gender: ""
        },
        resolver: zodResolver(registerSchema)
    })
    function getInputProbs(type, label, field) {
        return {
            type,
            label,
            variant: "bordered",
            isInvalid: !!field,
            errorMessage: field?.message
        }
    }
    async function signup(registerData) {
        const { data } = await axios.post("https://linked-posts.routemisr.com/users/signup", registerData)
        console.log(data);
    }
    return (
        <div className="min-h-screen bg-[#f4f6f8] flex items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
                {/* left Section*/}

                <div
                    style={{
                        backgroundImage: `url(${bgImage})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                    className="relative text-white p-8 flex flex-col justify-between overflow-hidden"
                >
                    <div className="absolute inset-0 bg-linear-to-br from-[#1f4f3a]/70 to-[#163c2c]/70 backdrop-blur-[1px]" />

                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-7 h-7 bg-white rounded-md" />
                                <span className="font-semibold text-base">Growgress</span>
                            </div>

                            <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
                                Start Your <br /> Growth Journey
                            </h1>

                            <p className="text-white/90 text-sm sm:text-base max-w-xs">
                                Create your Growgress account and manage tasks, track progress, and stay motivated in one structured platform.
                            </p>

                            <ul className="mt-6 space-y-3 text-sm">
                                <li className="flex items-center gap-2">✔ Visible progress tracking</li>
                                <li className="flex items-center gap-2">✔ Built-in motivation</li>
                                <li className="flex items-center gap-2">✔ Structured supervision</li>
                            </ul>
                        </div>

                        <div className="mt-8">
                            <div className="w-14 h-14 bg-green-400 rounded-xl" />
                        </div>
                    </div>
                </div>

                {/* Right Section*/}
                <div className="p-8">
                    <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
                        Create an Account
                    </h2>

                    <form onSubmit={handleSubmit(signup)} className="w-full grid gap-4">

                        <Input {...register('name')} {...getInputProbs("text", "Full Name", errors.name)} radius="lg" size="md" />

                        <Input {...register('email')} {...getInputProbs("text", "Email", errors.email)} radius="lg" size="md" />

                        <Input {...register('password')} {...getInputProbs("password", "Password", errors.password)} radius="lg" size="md" />

                        <Input {...register('rePassword')} {...getInputProbs("password", "Confirm Password", errors.rePassword)} radius="lg" size="md" />

                        <Input
                            {...register('dateOfBirth')}
                            type="date"
                            label="Birth date"
                            variant="bordered"
                            radius="lg"
                            className="w-full"
                        />

                        <Select
                            {...register("gender")}
                            label="Gender"
                            radius="lg"
                            className="w-full"
                        >
                            <SelectItem key="male">Male</SelectItem>
                            <SelectItem key="female">Female</SelectItem>
                        </Select>

                        {/* Mode Selection */}
                        <div className="mt-1">
                            <p className="text-sm font-medium mb-2 text-gray-600">
                                Mode Selection
                            </p>
                            <div className="flex gap-3">
                                <Button className="flex-1" radius="full" color="success" variant="solid" size="md">
                                    Professional
                                </Button>
                                <Button className="flex-1" radius="full" color="success" variant="bordered" size="md">
                                    Advisor
                                </Button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            radius="lg"
                            className="mt-5 w-full bg-[#3b5f4a] text-white font-medium hover:opacity-90 transition"
                            size="lg"
                        >
                            Create Account
                        </Button>
                    </form>

                    <div className="flex justify-between text-xs text-gray-400 mt-6">
                        <span className="hover:text-gray-600 cursor-pointer transition">Privacy Policy</span>
                        <span className="hover:text-gray-600 cursor-pointer transition">Terms of Service</span>
                        <span className="hover:text-gray-600 cursor-pointer transition">Contact Support</span>
                    </div>
                </div>
            </div>
        </div>




    )
}
