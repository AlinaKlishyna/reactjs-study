import { useState } from "react";
import Button from "./Button";

export default function RegisterForm({ user, onSave }) {
    const [form, setForm] = useState({
        first_name: user?.first_name ?? "Luke",
        last_name: user?.last_name ?? "Jones",
        email: user?.email ?? "",
        avatar: user?.avatar ?? "",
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
            first_name: form.first_name,
            last_name: form.last_name,
            email: form.email,
            avatar: form.avatar,
        });
    }

    return (
        <div className="register-form">
            <label>
                First name:
                <input
                    name="first_name"
                    value={form.first_name}
                    onChange={handleChange}
                />
            </label>

            <label>
                Last name:
                <input
                    name="last_name"
                    value={form.last_name}
                    onChange={handleChange}
                />
            </label>

            <label>
                Email:
                <input type="email" name="email" value={form.email} onChange={handleChange} />
            </label>

            <label>
                Avatar URL:
                <input name="avatar" value={form.avatar} onChange={handleChange} />
            </label>

            {form.avatar && (
                <img className="register-form-avatar-preview" src={form.avatar} alt="Avatar preview" />
            )}

            <Button onClick={handleSave}>Save</Button>
        </div>
    );
}