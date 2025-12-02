import { render, screen, fireEvent } from "@testing-library/react";
import StudentRegistrationForm from "./StudentRegistrationForm";
import { describe, it, expect } from "vitest";
import '@testing-library/jest-dom';

describe("Student Registration Form", () => {
  it("renders form inputs correctly", () => {
    render(<StudentRegistrationForm />);

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/age/i)).toBeInTheDocument();
  });

  it("shows validation errors when submitting empty form", () => {
    render(<StudentRegistrationForm />);

    const submitBtn = screen.getByText(/submit/i);
    fireEvent.click(submitBtn);

    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Age is required")).toBeInTheDocument();
  });

  it("shows success message on valid submission", () => {
    render(<StudentRegistrationForm />);

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "John Doe" },
    });

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "john@example.com" },
    });

    fireEvent.change(screen.getByLabelText(/age/i), {
      target: { value: "10" },
    });

    fireEvent.click(screen.getByText(/submit/i));

    expect(
      screen.getByText("Student registered successfully!")
    ).toBeInTheDocument();
  });
});
