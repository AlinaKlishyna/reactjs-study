import { useState } from "react";
import Button from "./Button";

export default function RegisterForm({ user, onSave }) {
    const [form, setForm] = useState({
        firstName: user?.firstname ?? "Luke",
        lastName: user?.lastname ?? "Jones",
        bio: user?.bio ?? "",
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setForm({
            ...form,
            [name]: value,
        });
    }

    function handleSave() {
        onSave({
            firstname: form.firstName,
            lastname: form.lastName,
            bio: form.bio,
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
                Bio:
                <textarea name="bio" value={form.bio} onChange={handleChange} />
            </label>

            <Button onClick={handleSave}>Save</Button>
        </div>
    );
}