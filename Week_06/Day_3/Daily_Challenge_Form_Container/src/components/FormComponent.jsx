// No "action" and method GET : on submit, the browser reloads the page
// with the entered data in the URL (ex: /?firstName=John&lastName=Doe...)
const textInput =
  "w-1/2 mb-2.5 px-1 py-0.5 text-xs bg-white border-2 border-gray-700 rounded-sm";

function FormComponent({ data, handleChange }) {
  return (
    <main className="max-w-5xl mx-auto p-2 font-sans">
      <h1 className="m-0 p-2 text-3xl font-bold text-white bg-[#3a3433] rounded-t">
        Sample form
      </h1>

      <form method="get" className="flex flex-col items-start gap-1 p-2 bg-[#deb887]">
        <input
          name="firstName"
          value={data.firstName}
          onChange={handleChange}
          placeholder="First Name"
          className={textInput}
        />
        <input
          name="lastName"
          value={data.lastName}
          onChange={handleChange}
          placeholder="Last Name"
          className={textInput}
        />
        <input
          name="age"
          value={data.age}
          onChange={handleChange}
          placeholder="Age"
          className={textInput}
        />

        <label className="flex items-center gap-1 mt-4">
          <input
            type="radio"
            name="gender"
            value="male"
            checked={data.gender === "male"}
            onChange={handleChange}
          />
          Male
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="gender"
            value="female"
            checked={data.gender === "female"}
            onChange={handleChange}
          />
          Female
        </label>

        <label className="font-bold">Select your destination</label>
        <select
          name="destination"
          value={data.destination}
          onChange={handleChange}
          className="mb-5 text-xs font-bold bg-white border border-gray-700"
        >
          <option value="">-- Please Choose a destination --</option>
          <option value="Thailand">Thailand</option>
          <option value="Japan">Japan</option>
          <option value="Brazil">Brazil</option>
        </select>

        <label className="font-bold">Dietary restrictions:</label>
        <div className="flex flex-col pl-5">
          <label className="flex items-center gap-1">
            <input
              type="checkbox"
              name="nutsFree"
              checked={data.nutsFree}
              onChange={handleChange}
            />
            Nuts free
          </label>
          <label className="flex items-center gap-1">
            <input
              type="checkbox"
              name="lactoseFree"
              checked={data.lactoseFree}
              onChange={handleChange}
            />
            Lactose free
          </label>
          <label className="flex items-center gap-1">
            <input
              type="checkbox"
              name="isVegan"
              checked={data.isVegan}
              onChange={handleChange}
            />
            Vegan
          </label>
        </div>

        <button
          type="submit"
          className="mx-2 mt-5 mb-2 px-5 py-1.5 text-sm font-bold bg-gray-100 border border-gray-400 rounded-sm cursor-pointer hover:bg-gray-200"
        >
          Submit
        </button>
      </form>

      <hr className="my-2 border-gray-300" />

      <section className="px-4 py-2 text-white bg-[#215757]">
        <h2 className="my-3 text-2xl font-bold">Entered information:</h2>
        <div className="space-y-4 italic">
          <p>
            Your name: {data.firstName} {data.lastName}
          </p>
          <p>Your age: {data.age}</p>
          <p>Your gender: {data.gender}</p>
          <p>Your destination: {data.destination}</p>
          <p>Your dietary restrictions:</p>
        </div>
        <div className="mt-3 pl-2 text-sm">
          <div>**Nuts free : {data.nutsFree ? "Yes" : "No"}</div>
          <div>**Lactose free : {data.lactoseFree ? "Yes" : "No"}</div>
          <div>**Vegan meal : {data.isVegan ? "Yes" : "No"}</div>
        </div>
      </section>
    </main>
  );
}

export default FormComponent;
