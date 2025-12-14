import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { updateProfile } from "../api/authApi.js";
import { useAuth } from "../contexts/AuthContext.jsx";

const UpdateCityForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { city: "", password: "" },
  });
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const onSubmit = async (data) => {
    try {
      setSubmitError("");
      setIsSubmitting(true);

        const formData = new FormData();
        formData.append('city', data.city);
        formData.append('password', data.password);

      const res = await updateProfile(formData)

      alert("Name updated successfully!");
      navigate("/profile");
    } catch (err) {
      console.error("Update Error:", err);
      const msg = err.response?.data?.error || "Update failed.";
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
        <h2 className="text-2xl font-bold text-[#F0F0F0] mb-4 text-center">
          Update City
        </h2>

        {submitError && (
          <p className="text-red-400 mb-4 p-3 bg-red-900/30 rounded-lg font-medium">
            {submitError}
          </p>
        )}

        <label className="block text-gray-300 mb-2">New City</label>
        <input
          type="text"
          {...register("city", { required: "City is required" })}
          className="w-full px-4 py-2 mb-4 text-white bg-[#333333] border border-gray-600 rounded-lg focus:outline-none"
        />
        {errors.city && <p className="text-red-500 text-sm">{errors.name.message}</p>}

        <label className="block text-gray-300 mb-2">Password</label>
        <input
          type="password"
          {...register("password", { required: "Password is required" })}
          className="w-full px-4 py-2 mb-4 text-white bg-[#333333] border border-gray-600 rounded-lg focus:outline-none"
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition"
        >
          {isSubmitting ? "Updating..." : "Update City"}
        </button>
      </form>
    </div>
  );
};

export default UpdateCityForm;
