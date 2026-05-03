import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createService } from "../services/api";
import { useToast } from "../components/toastContext";

const initialForm = {
  title: "",
  description: "",
  category: "",
  price: "",
  image: "",
};

function AddServicePage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (
      !formData.title ||
      !formData.description ||
      !formData.category ||
      !formData.price
    ) {
      return "Title, description, category, and price are required.";
    }

    const numericPrice = Number(formData.price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return "Price must be a valid non-negative number.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Please login to add a service.");
      return;
    }

    const validationMessage = validate();
    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    try {
      setLoading(true);
      await createService({
        title: formData.title,
        description: formData.description,
        category: formData.category,
        price: Number(formData.price),
        image: formData.image,
      });

      setSuccess("Service created successfully. Redirecting to Services...");
      showToast("Service added successfully.", "success");
      setFormData(initialForm);
      setTimeout(() => navigate("/services"), 900);
    } catch (apiError) {
      setError(
        apiError?.response?.data?.message ||
          "Failed to create service. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page page-top">
      <section className="card form-card">
        <h1>Add Service</h1>
        <p>Create a new service as a provider.</p>

        {error ? <div className="message error">{error}</div> : null}
        {success ? <div className="message success">{success}</div> : null}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              className="input"
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input
              className="input"
              id="description"
              name="description"
              type="text"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <input
              className="input"
              id="category"
              name="category"
              type="text"
              value={formData.category}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price</label>
            <input
              className="input"
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Image URL (optional)</label>
            <input
              className="input"
              id="image"
              name="image"
              type="url"
              value={formData.image}
              onChange={handleChange}
            />
          </div>

          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Add Service"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default AddServicePage;
