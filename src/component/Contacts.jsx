import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

const Contacts = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <dialog id="my_modal_3" className="modal modal-open">
        <div className="modal-box">
          <form onSubmit={handleSubmit(onSubmit)}>
            
            {/* Close button */}
            <Link to="/">
              <button
                className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                onClick={() => document.getElementById("my_modal_3").close()}
              >
                ✕
              </button>
            </Link>
            

            <h3 className="font-bold text-lg mb-4">Contact Us</h3>

            {/* Name */}
            <span>Name</span>
            <br />
            <input
              type="text"
              placeholder="Enter Your Name"
              className="w-110 px-3 py-1 mt-2 border rounded-md outline-none"
              {...register("name", { required: true })}
            />
            {errors.name && (
              <span className="text-sm text-red-500">
                Name is required
              </span>
            )}

            {/* Email */}
            <div className="mt-4">
              <span>Email</span>
              <br />
              <input
                type="email"
                placeholder="Enter Your Email"
                className="w-110 px-3 py-1 mt-2 border rounded-md outline-none"
                {...register("email", { required: true })}
              />
              {errors.email && (
                <span className="text-sm text-red-500">
                  Email is required
                </span>
              )}
            </div>

            {/* Message */}
            <div className="mt-4">
              <span>Message</span>
              <br />
              <textarea
                rows={4}
                placeholder="Enter Your Message"
                className="w-110 px-3 py-1 mt-2 border rounded-md outline-none"
                {...register("message", { required: true })}
              />
              {errors.message && (
                <span className="text-sm text-red-500">
                  Message is required
                </span>
              )}
            </div>

            {/* Submit */}

            <div className="flex justify-center mt-6">
              <Link to="/">
              <button
                type="submit"
                className="bg-pink-500 text-white rounded-md px-4 py-1 hover:bg-pink-700 duration-300"
              >
                Submit
              </button>
              </Link>
            </div>

          </form>
        </div>
      </dialog>
    </div>
  );
};

export default Contacts;
