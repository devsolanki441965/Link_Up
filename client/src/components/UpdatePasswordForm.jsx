import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { updatePassword } from "../api/authApi";

const UpdatePasswordForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { oldPassword: "", newPassword: "" },
  });

  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data) => {

    try {
        
      setSubmitError("");
      setIsSubmitting(true);

      const res = await updatePassword({
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
        });

      alert("Password changed successfully! Please log in again.");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    } catch (err) {
      console.error("Change Password Error:", err);
      const msg = err.response?.data?.message || "Failed to change password.";
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#121212]">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-8 bg-[#1E1E1E] rounded-xl shadow-2xl max-w-md w-full border border-gray-700"
      >
        <h2 className="text-2xl font-bold text-[#F0F0F0] mb-6 text-center">
          Update Password
        </h2>

        {submitError && (
          <p className="text-red-400 mb-4 p-3 bg-red-900/30 rounded-lg font-medium">
            {submitError}
          </p>
        )}

        <label className="block text-gray-300 mb-2">Old Password</label>
        <input
          type="password"
          {...register("oldPassword", { required: "Old password is required" })}
          className="w-full px-4 py-2 mb-4 text-white bg-[#333333] border border-gray-600 rounded-lg focus:outline-none"
          placeholder="Enter old password"
        />
        {errors.oldPassword && (
          <p className="text-red-500 text-sm mb-4">{errors.oldPassword.message}</p>
        )}

        <label className="block text-gray-300 mb-2">New Password</label>
        <input
          type="password"
          {...register("newPassword", { required: "New password is required" })}
          className="w-full px-4 py-2 mb-6 text-white bg-[#333333] border border-gray-600 rounded-lg focus:outline-none"
          placeholder="Enter new password"
        />
        {errors.newPassword && (
          <p className="text-red-500 text-sm mb-4">{errors.newPassword.message}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition"
        >
          {isSubmitting ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
};

export default UpdatePasswordForm;
