"use client"
import Image from "next/image";
import { FormEvent } from "react";

export default function Home() {


    const onFormSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        // const formData = new FormData();


    }
    return (<main>
        <form className="row g-3 needs-validation" noValidate onSubmit={(e) => onFormSubmit(e)}>
            <div className="col-md-4">
                <label htmlFor="validationCustom01" className="form-label">Full Name</label>
                <input type="text" className="form-control" id="validationCustom01" name="fullname" required />
                <div className="valid-feedback">
                    Looks good!
                </div>
            </div>
            <div className="col-md-4">
                <label htmlFor="validationCustom02" className="form-label">Mobile Number</label>
                <input type="number" className="form-control" id="validationCustom02" name="mobile" required />
                <div className="valid-feedback">
                    Looks good!
                </div>
            </div>
            <div className="col-md-4">
                <label htmlFor="validationCustom03" className="form-label">Email</label>
                <input type="email" className="form-control" id="validationCustom03" name="email" required />
                <div className="valid-feedback">
                    Looks good!
                </div>
            </div>
            <div className="col-md-4">
                <label htmlFor="validationCustom04" className="form-label">PAN Card number</label>
                <input type="text" className="form-control" id="validationCustom04" name="pan" required />
                <div className="valid-feedback">
                    Looks good!
                </div>
            </div>
            <div className="col-md-4">
                <label htmlFor="validationCustom05" className="form-label">Aadhar Number</label>
                <input type="number" className="form-control" id="validationCustom05" name="aadhar" required />
                <div className="valid-feedback">
                    Looks good!
                </div>
            </div>
            <div className="col-md-3">
                <label htmlFor="validationCustom06" className="form-label">Credit card type</label>
                <select className="form-select" id="validationCustom06" required>
                    <option selected disabled value="">Choose credit card type</option>
                    <option value="normal">Normal</option>
                    <option value="special">special</option>
                </select>
                <div className="invalid-feedback">
                    Please select a valid type.
                </div>
            </div>
            <div className="col-md-3">
                <label htmlFor="validationCustom07" className="form-label">Employment type</label>
                <select className="form-select" id="validationCustom07" required>
                    <option selected disabled value="">Choose Employment type</option>
                    <option value="contractor">Cotractor</option>
                    <option value="fulltime">Full time</option>
                </select>
                <div className="invalid-feedback">
                    Please select a valid Employment type.
                </div>
            </div>
            <div className="col-md-4">
                <label htmlFor="validationCustom08" className="form-label">Monthly income</label>
                <input type="number" className="form-control" id="validationCustom08" name="income" required />
                <div className="valid-feedback">
                    Looks good!
                </div>
            </div>
            <div className="col-12">
                <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="invalidCheck" required />
                    <label className="form-check-label" htmlFor="invalidCheck">
                        Agree to terms and conditions
                    </label>
                    <div className="invalid-feedback">
                        You must agree before submitting.
                    </div>
                </div>
            </div>
            <div className="col-12">
                <button className="btn btn-primary" type="submit">Submit form</button>
            </div>
        </form>
    </main>
    )
}
