import { useState } from "react";

export default function RegisterForm() {
    const [form, setForm] = useState({
        firstName: "Luke",
        lastName: "Jones",
        email: "lukeJones@sculpture.com",
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setForm({
            ...form,
            [name]: value,
        });
    }

    return (
        <div className="register-form">
            <label>
                First name:
                <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                />
            </label>

            <label>
                Last name:
                <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                />
            </label>

            <label>
                Email:
                <input name="email" value={form.email} onChange={handleChange} />
            </label>
        </div>
    );
}