"use server";

import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid contact number"),
  location: z.string().min(2, "Please specify where you live"),
});

export async function applyForMembership(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    location: formData.get("location"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, phone, location } = validatedFields.data;

  try {
    // Using FormSubmit.co AJAX endpoint - ZERO CONFIG required!
    // The first time you submit, you'll get an email to "Activate" the address.
    const response = await fetch("https://formsubmit.co/ajax/vt902214@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `New Vita Bella Application: ${name}`,
        Name: name,
        Email: email,
        Phone: phone,
        Location: location,
        _honey: "", // Honeypot for spam
        _template: "table", // Professional table layout
      }),
    });

    const result = await response.json();

    if (result.success === "true" || result.success === true) {
      return {
        success: true,
        message: "Application submitted! Check your email (vt902214@gmail.com) for a one-time 'Activation' link from FormSubmit to start receiving alerts.",
      };
    } else {
      throw new Error(result.message || "FormSubmit error");
    }

  } catch (error: any) {
    console.error("FormSubmit Error:", error);
    return {
      errors: { _form: [`Submission Error: ${error.message}. Please check your connection.`] },
    };
  }
}
