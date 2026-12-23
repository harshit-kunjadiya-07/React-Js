
import React from "react";

function Feedback() {
    return (
        <>
            <div className="m-5 p-5 mt-5 mb-5">

                <h2 className="text-center mb-4">
                    Feedback Form
                </h2>

                <form className="row g-3">

                    <div className="col-md-6">
                        <label htmlFor="inputEmail4" className="form-label">
                            Email
                        </label>
                        <input
                            type="email"
                            className="form-control"
                            id="inputEmail4"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="inputPassword4" className="form-label">
                            Password
                        </label>
                        <input
                            type="password"
                            className="form-control"
                            id="inputPassword4"
                            placeholder="Enter your password"
                        />
                    </div>

                    <div className="col-12">
                        <label htmlFor="inputAddress" className="form-label">
                            Address
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="inputAddress"
                            placeholder="Enter your address"
                        />
                    </div>

                    <div className="col-12">
                        <label htmlFor="inputAddress2" className="form-label">
                            Address 2
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="inputAddress2"
                            placeholder="Apartment, studio, or floor"
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="inputCity" className="form-label">
                            City
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="inputCity"
                            placeholder="Enter city"
                        />
                    </div>

                    <div className="col-md-4">
                        <label htmlFor="inputState" className="form-label">
                            State
                        </label>
                        <select id="inputState" className="form-select">
                            <option value="">Choose State...</option>
                            <option>Gujarat</option>
                            <option>Maharashtra</option>
                            <option>Rajasthan</option>
                            <option>Madhya Pradesh</option>
                        </select>
                    </div>

                    <div className="col-md-2">
                        <label htmlFor="inputZip" className="form-label">
                            Pin Code
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="inputZip"
                            placeholder="Zip"
                        />
                    </div>

                    <div className="col-12">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="gridCheck"
                            />
                            <label className="form-check-label" htmlFor="gridCheck">
                                I agree to the terms and conditions.
                            </label>
                        </div>
                    </div>

                    <div className="col-12">
                        <button type="submit" className="btn btn-primary">
                            Submit Feedback
                        </button>

                        <button type="reset" className="btn btn-secondary ms-2">
                            Reset
                        </button>
                    </div>

                </form>
            </div>
        </>
    );
}

export default Feedback;
