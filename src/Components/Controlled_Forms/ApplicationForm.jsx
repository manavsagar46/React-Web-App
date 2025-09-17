import React, { useState } from "react";

const ApplicationForm = () => {

  let initialState = {
    name : "",
    email : "",
    contact : "",
    dob: "",
    gender: "",
    skills: [],
    state: "",
    completeAddress: "",
    image: "",
    previewImage: "",
  };

  let [formData, setFromData] = useState(initialState);

  let handleChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    // console.log(name,value);
    // console.log(e.target.files)

    if(name === "image"){
      let file = e.target.files[0];
      if(file){
        console.log("File is there !!")

        let previewImageURL = URL.createObjectURL(file);
        console.log(previewImageURL);
        setFromData( {...formData , previewImage : previewImageURL})
      }
      return;
    }
    
  }

  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <section id="mainApplicationContainer">
      <div className="mainContainer">
        <header>
          <p
            style={{
              textAlign: "center",
              color: "white",
              fontSize: "24px",
              fontWeight: "500",
            }}
          >
            Application
          </p>
        </header>
        <main>
          <form action="" id="AppForm" onSubmit={handleSubmit}>
            <div className="form-block">
              <label htmlFor="form-block">Name</label>
              <input type="text" name="name" onChange={handleChange} />
            </div>

            <div className="form-block">
              <label htmlFor="email">Email</label>
              <input type="email" name="email" onChange={handleChange} />
            </div>

            <div className="form-block">
              <label htmlFor="contact">Contact</label>
              <input type="number" name="contact" onChange={handleChange} />
            </div>

            <div className="form-block">
              <label htmlFor="dob">DOB</label>
              <input type="date" name="dob" onChange={handleChange} />
            </div>

            <div className="form-block">
              <label htmlFor="gender">Gender</label>
              <div style={{display:"flex", gap:"20px"}}>
                <span>
                  Male
                  <input type="radio" name="gender" value={"male"} onChange={handleChange} />
                </span>

                <span>
                  Female
                  <input type="radio" name="gender" value={"Female"} onChange={handleChange} />
                </span>

                <span>
                  Other
                  <input type="radio" name="gender" value={"Others"} onChange={handleChange} />
                </span>

              </div>
            </div>

            <div className="form-block">
              <label htmlFor="skills">Skills</label>
              <div style={{display:"flex", gap:"20px"}}>
                <span>
                  Html
                  <input type="checkbox" name="skills" value={"html"} onChange={handleChange} />
                </span>
                <span>
                  CSS
                  <input type="checkbox" name="skills" value={"Css"} onChange={handleChange} />
                </span>
                <span>
                  JS
                  <input type="checkbox" name="skills" value={"JS"} onChange={handleChange} />
                </span>
              </div>
            </div>
            
            <div className="form-block">
              <label htmlFor="state">State</label>
              <select name="state" onChange={handleChange}>
                <option value="Haryana">Haryana</option>
                <option value="Delhi">Delhi</option>
                <option value="Punjab">Punjab</option>
                <option value="Goa">Goa</option>
              </select>
            </div>

            <div className="form-block">
              <label htmlFor="">Complete Address</label>
              <textarea
                name="completeAddress"
                onChange={handleChange}
                id=""
              ></textarea>
            </div>

            <div className="form-block">
              <label htmlFor="">Upload image</label>
              <input type="file" name="image" onChange={handleChange} />
            </div>

            {formData.previewImage != "" && (
              <div>
                <img
                  src={formData.previewImage}
                  // src="https://cdn-icons-png.flaticon.com/512/69/69544.png"
                  alt=""
                  style={{
                    height: "80px",
                    width: "80px",
                    borderRadius: "8px",
                  }}
                />
              </div>
            )}

            <div style={{ width: "100%" }}>
              <button
                style={{
                  padding: "5px",
                  width: "100%",
                  borderRadius: "7px",
                  margin: "10px 0px",
                }}
              >
                Submit
              </button>
            </div>



          </form>
        </main>
      </div>
    </section>
  );
};

export default ApplicationForm;
