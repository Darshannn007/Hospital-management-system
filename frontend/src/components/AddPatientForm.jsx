import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { addPatient, updatePatient } from "../services/patientService";
import { toast } from "react-hot-toast";
import CustomSelect from "./CustomSelect";

function AddPatientForm({ onClose, editPatient }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (editPatient && editPatient.id) {
        await updatePatient(editPatient.id, formData);
        toast.success("Patient updated successfully!");
      } else {
        await addPatient(formData);
        toast.success("Patient registered successfully!");
      }
      onClose();
    } catch (error) {
      console.log(error);
      toast.error("Failed to save patient record");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (editPatient) {
      setFormData(editPatient);
    }
  }, [editPatient]);

  return (
    <div className="fixed inset-0 bg-[#2b2026]/45 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <motion.form
        initial={{ scale: 0.92, y: 16, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 16, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        onSubmit={handleSubmit}
        className="glass-card p-7 rounded-[28px] w-full max-w-sm space-y-5"
      >
        <div>
          <p className="editorial-kicker text-[#7c5265] dark:text-[#e6b39d]">
            HMS Registry Module
          </p>
          <h2 className="text-xl font-semibold text-[#2b2026] dark:text-[#f5ede8] tracking-tight mt-1">
            {editPatient ? "Edit Patient Record" : "Add New Patient"}
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="editorial-kicker block mb-1.5">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter patient full name"
              value={formData.name || ""}
              onChange={handleChange}
              className="w-full px-4 py-3 glass-input rounded-2xl text-xs outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="editorial-kicker block mb-1.5">Age</label>
              <input
                type="number"
                name="age"
                placeholder="Age"
                value={formData.age || ""}
                onChange={handleChange}
                className="w-full px-4 py-3 glass-input rounded-2xl text-xs outline-none"
                required
              />
            </div>

            <div className="relative z-30">
              <label className="editorial-kicker block mb-1.5">Gender</label>
              <CustomSelect
                value={formData.gender || ""}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, gender: val }))
                }
                placeholder="Select"
                options={[
                  { value: "Male", label: "Male" },
                  { value: "Female", label: "Female" },
                ]}
              />
            </div>
          </div>

          <div>
            <label className="editorial-kicker block mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="e.g. +91 98765 43210"
              value={formData.phone || ""}
              onChange={handleChange}
              className="w-full px-4 py-3 glass-input rounded-2xl text-xs outline-none"
              required
            />
          </div>
        </div>

        <div className="flex justify-end items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-medium btn-soma-ghost"
          >
            Cancel
          </button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="px-6 py-2.5 btn-soma-primary rounded-full text-xs font-semibold tracking-wide"
          >
            {isLoading ? "Saving..." : "Save Record"}
          </motion.button>
        </div>
      </motion.form>
    </div>
  );
}

export default AddPatientForm;
