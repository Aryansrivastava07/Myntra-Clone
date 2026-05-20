import React from 'react'

const FormCard = ({ formSchema, title, formData, setFormData, handleSubmit }: any) => {
    return (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-center mb-6">
                {title}
            </h2>
            <form className="space-y-4" onSubmit={(e) => handleSubmit(e)}>
                {formSchema.map((field: any) => {
                    if (field.type === "submit") {
                        return (
                            <button
                                key={field.id}
                                type="submit"
                                className="w-full py-2 bg-[#f6339a] text-white rounded-xl hover:bg-blue-700 transition"
                            >
                                {field.value}
                            </button>
                        );
                    }
                    else if (field.type === "button") {
                        return (
                            <button
                                key={field.id}
                                type="button"
                                className="w-full py-2 bg-[#f6339a] text-white rounded-xl hover:bg-blue-700 transition"
                            >
                                {field.value}
                            </button>
                        );
                    }

                    else if (field.type === "reset") {
                        return (
                            <button
                                key={field.id}
                                type="reset"
                                className="w-full py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-100 transition"
                            >
                                {field.value}
                            </button>
                        );
                    }
                    else {
                        return (
                            <div key={field?.id}>
                                <input
                                    type={field?.type}
                                    name={field?.name}
                                    placeholder={field?.placeHolder}
                                    value={formData[field.name]}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:outline-none "
                                    onChange={(e) =>
                                        setFormData((prev: any) => ({
                                            ...prev,
                                            [field.name]: e.target.value
                                        }))
                                    }
                                />
                            </div>
                        );
                    }
                })}
            </form>
        </div>
    )
}

export default FormCard